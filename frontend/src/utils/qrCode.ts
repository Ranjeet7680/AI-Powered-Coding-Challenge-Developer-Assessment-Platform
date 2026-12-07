/**
 * Self-contained ISO/IEC 18004 QR Code encoder (Byte mode, Error Correction Level M, Versions 1-10).
 * Produces standard scannable QR matrices with zero external dependencies.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_EXP[i + 255] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(ecCount: number): number[] {
  let poly = [1];
  for (let i = 0; i < ecCount; i += 1) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEcBytes(data: number[], ecCount: number): number[] {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Array<number>(data.length + ecCount).fill(0);
  for (let i = 0; i < data.length; i += 1) res[i] = data[i];
  for (let i = 0; i < data.length; i += 1) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

interface RsBlockSpec {
  dataCount: number;
  ecCount: number;
}

// Verified ISO/IEC 18004 EC Level M RS block specs for Versions 1..10
const RS_BLOCKS_M: Record<number, RsBlockSpec[]> = {
  1: [{ dataCount: 16, ecCount: 10 }],
  2: [{ dataCount: 28, ecCount: 16 }],
  3: [{ dataCount: 44, ecCount: 26 }],
  4: [
    { dataCount: 32, ecCount: 18 },
    { dataCount: 32, ecCount: 18 },
  ],
  5: [
    { dataCount: 43, ecCount: 24 },
    { dataCount: 43, ecCount: 24 },
  ],
  6: [
    { dataCount: 27, ecCount: 16 },
    { dataCount: 27, ecCount: 16 },
    { dataCount: 27, ecCount: 16 },
    { dataCount: 27, ecCount: 16 },
  ],
  7: [
    { dataCount: 31, ecCount: 18 },
    { dataCount: 31, ecCount: 18 },
    { dataCount: 31, ecCount: 18 },
    { dataCount: 31, ecCount: 18 },
  ],
  8: [
    { dataCount: 38, ecCount: 22 },
    { dataCount: 38, ecCount: 22 },
    { dataCount: 39, ecCount: 22 },
    { dataCount: 39, ecCount: 22 },
  ],
  9: [
    { dataCount: 36, ecCount: 22 },
    { dataCount: 36, ecCount: 22 },
    { dataCount: 36, ecCount: 22 },
    { dataCount: 37, ecCount: 22 },
    { dataCount: 37, ecCount: 22 },
  ],
  10: [
    { dataCount: 43, ecCount: 26 },
    { dataCount: 43, ecCount: 26 },
    { dataCount: 43, ecCount: 26 },
    { dataCount: 43, ecCount: 26 },
    { dataCount: 44, ecCount: 26 },
  ],
};

const ALIGNMENT_POSITIONS: Record<number, number[]> = {
  1: [],
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50],
};

// Precomputed BCH format info strings for EC Level M (00) + mask 0..7
const FORMAT_INFO_M = [
  0b101010000010010,
  0b101000100100101,
  0b101111001111100,
  0b101101101001011,
  0b100010111111001,
  0b100000011001110,
  0b100111110010111,
  0b100101010100000,
];

const VERSION_INFO: Record<number, number> = {
  7: 0b000111110010010100,
  8: 0b001000010110111100,
  9: 0b001001101010011001,
  10: 0b001010010011010011,
};

function selectVersion(byteLength: number): number {
  for (let v = 1; v <= 10; v += 1) {
    const blocks = RS_BLOCKS_M[v];
    const totalDataBytes = blocks.reduce((acc, b) => acc + b.dataCount, 0);
    const headerBits = v <= 9 ? 12 : 20;
    if (headerBits + byteLength * 8 <= totalDataBytes * 8) {
      return v;
    }
  }
  return 10;
}

function encodeCodewords(payloadBytes: Uint8Array, version: number): number[] {
  const blocks = RS_BLOCKS_M[version];
  const totalDataBytes = blocks.reduce((acc, b) => acc + b.dataCount, 0);
  const maxBytes = version <= 9 ? totalDataBytes - 2 : totalDataBytes - 3;
  const trimmed = payloadBytes.slice(0, Math.min(payloadBytes.length, maxBytes));

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1);
    }
  };

  // Byte mode indicator (0100) + byte length
  pushBits(0b0100, 4);
  pushBits(trimmed.length, version <= 9 ? 8 : 16);
  for (const b of trimmed) pushBits(b, 8);

  const totalBits = totalDataBytes * 8;
  const terminator = Math.min(4, totalBits - bits.length);
  for (let i = 0; i < terminator; i += 1) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j += 1) byte = (byte << 1) | bits[i + j];
    dataBytes.push(byte);
  }

  let padToggle = 0;
  while (dataBytes.length < totalDataBytes) {
    dataBytes.push(padToggle % 2 === 0 ? 0xec : 0x11);
    padToggle += 1;
  }

  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  let offset = 0;
  for (const block of blocks) {
    const slice = dataBytes.slice(offset, offset + block.dataCount);
    offset += block.dataCount;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEcBytes(slice, block.ecCount));
  }

  const interleaved: number[] = [];
  const maxData = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxData; i += 1) {
    for (const blk of dataBlocks) {
      if (i < blk.length) interleaved.push(blk[i]);
    }
  }
  const maxEc = Math.max(...ecBlocks.map((b) => b.length));
  for (let i = 0; i < maxEc; i += 1) {
    for (const blk of ecBlocks) {
      if (i < blk.length) interleaved.push(blk[i]);
    }
  }
  return interleaved;
}

function createReservedGrid(size: number): { modules: boolean[][]; reserved: boolean[][] } {
  const modules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const reserved = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  return { modules, reserved };
}

function placeFinder(
  modules: boolean[][],
  reserved: boolean[][],
  row: number,
  col: number,
  size: number
) {
  for (let r = -1; r <= 7; r += 1) {
    for (let c = -1; c <= 7; c += 1) {
      const rr = row + r;
      const cc = col + c;
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
      reserved[rr][cc] = true;
      const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6);
      const inInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
      modules[rr][cc] = inOuter || inInner;
    }
  }
}

function placeAlignment(modules: boolean[][], reserved: boolean[][], row: number, col: number) {
  for (let r = -2; r <= 2; r += 1) {
    for (let c = -2; c <= 2; c += 1) {
      const rr = row + r;
      const cc = col + c;
      reserved[rr][cc] = true;
      modules[rr][cc] = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
    }
  }
}

function applyMaskRule(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return false;
  }
}

function writeFormatAndVersion(modules: boolean[][], size: number, version: number, mask: number) {
  const formatBits = FORMAT_INFO_M[mask];
  for (let i = 0; i < 15; i += 1) {
    const bit = ((formatBits >> i) & 1) === 1;
    // Vertical copy (left)
    if (i < 6) modules[i][8] = bit;
    else if (i < 8) modules[i + 1][8] = bit;
    else modules[size - 15 + i][8] = bit;

    // Horizontal copy (top)
    if (i < 8) modules[8][size - i - 1] = bit;
    else if (i < 9) modules[8][15 - i] = bit;
    else modules[8][15 - i - 1] = bit;
  }
  modules[size - 8][8] = true;

  if (version >= 7) {
    const vBits = VERSION_INFO[version];
    for (let i = 0; i < 18; i += 1) {
      const bit = ((vBits >> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = (i % 3) + size - 11;
      modules[a][b] = bit;
      modules[b][a] = bit;
    }
  }
}

function computePenalty(modules: boolean[][]): number {
  const n = modules.length;
  let penalty = 0;

  // Rule 1: 5+ consecutive same-color modules in row or col
  for (let r = 0; r < n; r += 1) {
    let runColor = modules[r][0];
    let runLen = 1;
    for (let c = 1; c < n; c += 1) {
      if (modules[r][c] === runColor) {
        runLen += 1;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = modules[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < n; c += 1) {
    let runColor = modules[0][c];
    let runLen = 1;
    for (let r = 1; r < n; r += 1) {
      if (modules[r][c] === runColor) {
        runLen += 1;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = modules[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // Rule 2: 2x2 same-color blocks
  for (let r = 0; r < n - 1; r += 1) {
    for (let c = 0; c < n - 1; c += 1) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule 3: 1:1:3:1:1 patterns (dark-light-dark-dark-dark-light-dark + 4 light padding)
  const checkPattern = (seq: boolean[]) => {
    let count = 0;
    for (let i = 0; i <= seq.length - 11; i += 1) {
      const p1 =
        seq[i] &&
        !seq[i + 1] &&
        seq[i + 2] &&
        seq[i + 3] &&
        seq[i + 4] &&
        !seq[i + 5] &&
        seq[i + 6] &&
        !seq[i + 7] &&
        !seq[i + 8] &&
        !seq[i + 9] &&
        !seq[i + 10];
      const p2 =
        !seq[i] &&
        !seq[i + 1] &&
        !seq[i + 2] &&
        !seq[i + 3] &&
        seq[i + 4] &&
        !seq[i + 5] &&
        seq[i + 6] &&
        seq[i + 7] &&
        seq[i + 8] &&
        !seq[i + 9] &&
        seq[i + 10];
      if (p1 || p2) count += 40;
    }
    return count;
  };

  for (let r = 0; r < n; r += 1) penalty += checkPattern(modules[r]);
  for (let c = 0; c < n; c += 1) {
    const colSeq = new Array<boolean>(n);
    for (let r = 0; r < n; r += 1) colSeq[r] = modules[r][c];
    penalty += checkPattern(colSeq);
  }

  // Rule 4: Proportion of dark modules
  let darkCount = 0;
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (modules[r][c]) darkCount += 1;
    }
  }
  const percent = (darkCount * 100) / (n * n);
  const k = Math.floor(Math.abs(percent - 50) / 5);
  penalty += k * 10;

  return penalty;
}

/** Generate a standard ISO/IEC 18004 QR code boolean matrix (true = dark module). */
export function generateQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text || 'https://coding-task-factory.vercel.app');
  const version = selectVersion(bytes.length);
  const size = version * 4 + 17;
  const codewords = encodeCodewords(bytes, version);

  const { modules: baseModules, reserved } = createReservedGrid(size);

  // Finder + separator patterns
  placeFinder(baseModules, reserved, 0, 0, size);
  placeFinder(baseModules, reserved, 0, size - 7, size);
  placeFinder(baseModules, reserved, size - 7, 0, size);

  // Alignment patterns (placed before timing so centers on row/col 6 are never skipped)
  const posList = ALIGNMENT_POSITIONS[version] || [];
  for (const r of posList) {
    for (const c of posList) {
      if (reserved[r][c]) continue;
      placeAlignment(baseModules, reserved, r, c);
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    if (!reserved[6][i]) {
      reserved[6][i] = true;
      baseModules[6][i] = i % 2 === 0;
    }
    if (!reserved[i][6]) {
      reserved[i][6] = true;
      baseModules[i][6] = i % 2 === 0;
    }
  }

  // Reserve format info & dark module
  for (let i = 0; i < 9; i += 1) {
    reserved[8][i] = true;
    reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i += 1) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  // Reserve version info if version >= 7
  if (version >= 7) {
    for (let a = 0; a < 6; a += 1) {
      for (let b = 0; b < 3; b += 1) {
        reserved[a][size - 11 + b] = true;
        reserved[size - 11 + b][a] = true;
      }
    }
  }

  // Place data & EC bits in zigzag columns
  let bitIndex = 0;
  const totalBits = codewords.length * 8;
  let up = true;
  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol -= 1;
    for (let step = 0; step < size; step += 1) {
      const r = up ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc += 1) {
        const c = rightCol - dc;
        if (reserved[r][c]) continue;
        let isDark = false;
        if (bitIndex < totalBits) {
          const byte = codewords[bitIndex >> 3];
          isDark = ((byte >> (7 - (bitIndex & 7))) & 1) === 1;
          bitIndex += 1;
        }
        baseModules[r][c] = isDark;
      }
    }
    up = !up;
  }

  // Select optimal mask pattern
  let bestMask = 0;
  let bestPenalty = Number.POSITIVE_INFINITY;
  let bestGrid: boolean[][] = baseModules;

  for (let mask = 0; mask < 8; mask += 1) {
    const candidate = baseModules.map((row, r) =>
      row.map((val, c) => (reserved[r][c] ? val : val !== applyMaskRule(mask, r, c)))
    );
    writeFormatAndVersion(candidate, size, version, mask);
    const penalty = computePenalty(candidate);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestMask = mask;
      bestGrid = candidate;
    }
  }

  void bestMask;
  return bestGrid;
}

/** Paint a gapless scannable QR code onto a Canvas 2D context with a 4-module white quiet zone. */
export function drawQrCodeToCanvas(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  boxSize: number,
  fg = '#000000',
  bg = '#ffffff'
): void {
  const matrix = generateQrMatrix(text);
  const n = matrix.length;
  const quiet = 4;
  const totalModules = n + quiet * 2;
  const cell = boxSize / totalModules;

  ctx.save();
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, boxSize, boxSize);

  ctx.fillStyle = fg;
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (!matrix[r][c]) continue;
      const mx = Math.floor(x + (c + quiet) * cell);
      const my = Math.floor(y + (r + quiet) * cell);
      const nextX = Math.floor(x + (c + quiet + 1) * cell);
      const nextY = Math.floor(y + (r + quiet + 1) * cell);
      ctx.fillRect(mx, my, Math.max(1, nextX - mx), Math.max(1, nextY - my));
    }
  }
  ctx.restore();
}
