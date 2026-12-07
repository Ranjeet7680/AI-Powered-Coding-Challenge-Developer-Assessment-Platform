import React, { useMemo } from 'react';
import { generateQrMatrix } from '../../utils/qrCode';

interface VerificationQrCodeProps {
  value: string;
  size?: number;
  className?: string;
}

/** Crisp gapless SVG QR code with a standard 4-module quiet zone for reliable mobile scanning. */
export const VerificationQrCode: React.FC<VerificationQrCodeProps> = ({
  value,
  size = 112,
  className = '',
}) => {
  const matrix = useMemo(() => generateQrMatrix(value), [value]);
  const n = matrix.length;
  const quiet = 4;
  const total = n + quiet * 2;

  return (
    <div
      className={`inline-flex items-center justify-center rounded-lg bg-white p-1 border border-white/20 shrink-0 ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${total} ${total}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label={`QR verification code for ${value}`}
      >
        <rect x={0} y={0} width={total} height={total} fill="#ffffff" />
        {matrix.map((row, r) =>
          row.map((dark, c) =>
            dark ? (
              <rect
                key={`${r}-${c}`}
                x={c + quiet}
                y={r + quiet}
                width={1}
                height={1}
                fill="#000000"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};
