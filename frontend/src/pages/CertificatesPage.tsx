import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Certificate } from '../types';
import { useAuth, useToast } from '../context/useContexts';
import {
  Award,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Lock,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { VerificationQrCode } from '../components/common/VerificationQrCode';
import { SignatureMark } from '../components/common/SignatureMark';
import { SIGNATURE_STROKES } from '../utils/signatureStrokes';
import {
  SocialPlatform,
  buildFacebookShareUrl,
  buildLinkedInAddToProfileUrl,
  buildLinkedInFeedShareUrl,
  buildSocialPostMessage,
  buildWhatsAppShareUrl,
  downloadSocialCardPng,
  formatCertificateDate,
  getVerificationUrl,
} from '../utils/certificateShare';
import { generateQrMatrix } from '../utils/qrCode';

const PlatformBadgeIcon: React.FC<{ platform: SocialPlatform; className?: string }> = ({
  platform,
  className = 'w-4 h-4',
}) => {
  if (platform === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    );
  }
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.81 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.26.62.88 2.14.95 2.3.08.15.13.34.03.54-.1.2-.15.34-.3.51-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.46 1.52.3.15.48.13.66-.08.18-.21.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.08.13.08.73-.16 1.41Z" />
    </svg>
  );
};

const PLATFORM_META: Record<SocialPlatform, { label: string; hint: string }> = {
  linkedin: {
    label: 'LinkedIn',
    hint: 'Pre-formatted post with verification URL and LinkedIn Add-to-Profile sync.',
  },
  instagram: {
    label: 'Instagram',
    hint: 'Export a 1080×1080 PNG card image and copy the caption below.',
  },
  facebook: {
    label: 'Facebook',
    hint: 'Share your verified link or download a 1200×630 PNG card.',
  },
  whatsapp: {
    label: 'WhatsApp',
    hint: 'Formatted summary message ready to send to peers or recruiters.',
  },
};

export const CertificatesPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [modalTab, setModalTab] = useState<'diploma' | 'share'>('diploma');
  const [platform, setPlatform] = useState<SocialPlatform>('linkedin');
  const [postDraft, setPostDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [downloadingPdfId, setDownloadingPdfId] = useState<string | null>(null);
  const [exportingCard, setExportingCard] = useState(false);

  useEffect(() => {
    api.getCertificates()
      .then(setCertificates)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const openCertificateModal = (
    cert: Certificate,
    initialTab: 'diploma' | 'share' = 'diploma',
    initialPlatform: SocialPlatform = 'linkedin'
  ) => {
    setSelectedCert(cert);
    setModalTab(initialTab);
    setPlatform(initialPlatform);
    setPostDraft(buildSocialPostMessage(cert, initialPlatform, user?.full_name));
  };

  const handlePlatformSelect = (nextPlatform: SocialPlatform) => {
    setPlatform(nextPlatform);
    if (selectedCert) {
      setPostDraft(buildSocialPostMessage(selectedCert, nextPlatform, user?.full_name));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async (cert: Certificate) => {
    setDownloadingPdfId(cert.credential_id);
    try {
      await api.downloadCertificatePdf(cert.credential_id);
      showToast(`Downloaded ${cert.credential_id}.pdf.`, 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'PDF download failed.', 'error');
    } finally {
      setDownloadingPdfId(null);
    }
  };

  const handleDownloadSvg = (cert: Certificate) => {
    const recipient = (cert.recipient_name || user?.full_name || 'Developer').replace(/[<>&]/g, '');
    const title = cert.title.replace(/[<>&]/g, '');
    const dateStr = formatCertificateDate(cert.issue_date);
    const skillsLine = (cert.skills_verified || [cert.category]).slice(0, 4).join('  ·  ').replace(/[<>&]/g, '');
    const hashShort = cert.credential_hash ? `0x${cert.credential_hash.slice(0, 28)}...` : 'VERIFIED';
    const verifyUrl = getVerificationUrl(cert.credential_id);
    const qrMatrix = generateQrMatrix(verifyUrl);
    const qrN = qrMatrix.length;
    const qrQuiet = 4;
    const qrTotal = qrN + qrQuiet * 2;
    const qrSizePx = 92;
    const qrCellPx = qrSizePx / qrTotal;
    const qrRects = qrMatrix
      .flatMap((row, r) =>
        row.map((on, c) =>
          on
            ? `<rect x="${(434 + (c + qrQuiet) * qrCellPx).toFixed(2)}" y="${(472 + (r + qrQuiet) * qrCellPx).toFixed(2)}" width="${(qrCellPx + 0.05).toFixed(2)}" height="${(qrCellPx + 0.05).toFixed(2)}" fill="#000000"/>`
            : ''
        )
      )
      .join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
  <rect width="960" height="600" rx="16" fill="#141415" stroke="#e5a00d" stroke-width="2"/>
  <rect x="20" y="20" width="920" height="560" rx="12" fill="#19191b" stroke="#2c2c30" stroke-width="1"/>
  <text x="480" y="78" text-anchor="middle" fill="#e5a00d" font-family="monospace" font-size="13" font-weight="500">Certificate of Engineering Mastery</text>
  <text x="480" y="114" text-anchor="middle" fill="#ededed" font-family="sans-serif" font-size="22" font-weight="500">${(cert.issuer_name || 'Coding Task Factory Academy').replace(/[<>&]/g, '')}</text>
  <text x="480" y="168" text-anchor="middle" fill="#85858b" font-family="sans-serif" font-size="14">Awarded to</text>
  <text x="480" y="220" text-anchor="middle" fill="#ededed" font-family="Georgia, serif" font-size="40" font-weight="500">${recipient}</text>
  <line x1="250" y1="236" x2="710" y2="236" stroke="#2c2c30" stroke-width="1.5"/>
  <text x="480" y="274" text-anchor="middle" fill="#85858b" font-family="sans-serif" font-size="14">For verified engineering mastery in</text>
  <text x="480" y="316" text-anchor="middle" fill="#ededed" font-family="sans-serif" font-size="22" font-weight="500">${title}</text>
  <text x="480" y="358" text-anchor="middle" fill="#4cc38a" font-family="monospace" font-size="14">Standing: ${cert.grade.replace(/[<>&]/g, '')}  |  Score: ${cert.score_percent ?? 98}%  |  ${cert.challenges_completed ?? 12}+ Tasks</text>
  <text x="480" y="405" text-anchor="middle" fill="#a1a1a6" font-family="sans-serif" font-size="13">${skillsLine}</text>
  <line x1="70" y1="455" x2="890" y2="455" stroke="#2c2c30" stroke-width="1"/>
  <text x="70" y="492" fill="#85858b" font-family="monospace" font-size="12">Issued: ${dateStr}</text>
  <text x="70" y="516" fill="#4cc38a" font-family="monospace" font-size="11">SHA-256: ${hashShort}</text>
  <rect x="434" y="472" width="${qrSizePx}" height="${qrSizePx}" rx="6" fill="#ffffff"/>
  ${qrRects}
  <text x="890" y="484" text-anchor="end" fill="#ededed" font-family="monospace" font-size="13">Credential ID: ${cert.credential_id}</text>
  <g transform="translate(760, 488) scale(0.58)">
    ${SIGNATURE_STROKES.primary.map((d, i) => `<path d="${d}" fill="none" stroke="#f3f3f5" stroke-width="${i === 0 || i === 3 ? '3.4' : '2.8'}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <circle cx="${SIGNATURE_STROKES.dot.cx}" cy="${SIGNATURE_STROKES.dot.cy}" r="2.2" fill="#f3f3f5"/>
    <path d="${SIGNATURE_STROKES.flourish}" fill="none" stroke="#e5a00d" stroke-opacity="0.75" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  <line x1="762" y1="523" x2="890" y2="523" stroke="#3f3f46" stroke-width="1"/>
  <text x="890" y="540" text-anchor="end" fill="#ededed" font-family="sans-serif" font-size="12" font-weight="500">${(cert.signatory_name || 'Dr. Aris Thorne').replace(/[<>&]/g, '')}</text>
  <text x="890" y="555" text-anchor="end" fill="#85858b" font-family="sans-serif" font-size="10">${(cert.signatory_title || 'Chief Curriculum Architect').replace(/[<>&]/g, '')}</text>
</svg>`;

    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cert.credential_id}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyPost = () => {
    navigator.clipboard.writeText(postDraft);
    showToast(`${PLATFORM_META[platform].label} post copied.`, 'success');
  };

  const handleCopyVerifyUrl = (cert: Certificate) => {
    navigator.clipboard.writeText(getVerificationUrl(cert.credential_id));
    showToast('Verification link copied.', 'success');
  };

  const handleExportCard = async (format: 'square' | 'landscape') => {
    if (!selectedCert) return;
    setExportingCard(true);
    try {
      await downloadSocialCardPng(selectedCert, format, user?.full_name);
      showToast(
        `Exported ${format === 'square' ? '1080×1080' : '1200×630'} PNG card.`,
        'success'
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to render social card.', 'error');
    } finally {
      setExportingCard(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#ededed]">
            Certificates
          </h1>
          <p className="text-sm text-[#85858b] mt-1">
            SHA-256 verified diplomas with vector PDF export and social card tools
          </p>
        </div>

        <span className="font-mono text-xs text-[#a1a1a6] tabular-nums self-start sm:self-auto">
          {certificates.length} verified credentials
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 no-print">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-xl bg-[#19191b] border border-white/[0.08] animate-pulse p-6" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 no-print tabular-nums">
          {certificates.map((cert) => {
            const skills = (cert.skills_verified || []).slice(0, 3);
            const extraSkills = Math.max(0, (cert.skills_verified?.length || 0) - 3);
            return (
              <div
                key={cert.id}
                className="p-5 rounded-xl bg-[#19191b] border border-white/[0.08] hover:border-white/[0.14] transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-[#222225] border border-white/[0.08] flex items-center justify-center text-[#e5a00d]">
                      <Award strokeWidth={1.5} className="w-4 h-4" />
                    </div>
                    <div className="text-right font-mono text-xs">
                      <span className="text-[#4cc38a] block">{cert.grade}</span>
                      <span className="text-[#85858b] text-[11px]">
                        {cert.challenges_completed ?? 12}+ tasks · {cert.completion_hours ?? 24}h
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-base font-medium text-[#ededed] leading-snug">{cert.title}</h2>
                    <p className="text-xs text-[#85858b] mt-1">
                      {cert.issuer_name || 'Coding Task Factory Academy'} · {cert.category}
                    </p>
                  </div>

                  {cert.summary && (
                    <p className="text-xs text-[#a1a1a6] line-clamp-2 leading-relaxed">{cert.summary}</p>
                  )}

                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {skills.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] px-2 py-0.5 rounded bg-[#141415] text-[#a1a1a6] border border-white/[0.08]"
                        >
                          {s}
                        </span>
                      ))}
                      {extraSkills > 0 && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[#141415] text-[#85858b]">
                          +{extraSkills}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-white/[0.08] space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#85858b]">
                    <span className="text-[#ededed]">{cert.credential_id}</span>
                    <span>{formatCertificateDate(cert.issue_date)}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => openCertificateModal(cert, 'diploma')}
                      className="h-8 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => openCertificateModal(cert, 'share', 'linkedin')}
                      className="inline-flex items-center justify-center gap-1.5 h-8 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors"
                    >
                      <Share2 strokeWidth={1.5} className="w-3.5 h-3.5 text-[#a1a1a6]" />
                      <span>Share</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(cert)}
                      disabled={downloadingPdfId === cert.credential_id}
                      className="inline-flex items-center justify-center gap-1.5 h-8 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors disabled:opacity-50"
                    >
                      <FileText strokeWidth={1.5} className="w-3.5 h-3.5 text-[#e5a00d]" />
                      <span>{downloadingPdfId === cert.credential_id ? '...' : 'PDF'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn print-certificate"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto custom-scrollbar bg-[#19191b] border border-white/[0.12] rounded-2xl p-4 sm:p-8 shadow-2xl flex flex-col relative print-certificate-shell"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 no-print">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#141415] border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setModalTab('diploma')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    modalTab === 'diploma' ? 'bg-[#222225] text-[#ededed]' : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  <ShieldCheck strokeWidth={1.5} className="w-3.5 h-3.5" />
                  <span>Diploma</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('share')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    modalTab === 'share' ? 'bg-[#222225] text-[#ededed]' : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  <Share2 strokeWidth={1.5} className="w-3.5 h-3.5" />
                  <span>Share studio</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to={`/verify/${selectedCert.credential_id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] border border-white/[0.08] hover:bg-[#2a2a2e] transition-colors"
                >
                  <ExternalLink strokeWidth={1.5} className="w-3.5 h-3.5 text-[#4cc38a]" />
                  <span>Public verify page</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="w-8 h-8 flex items-center justify-center text-[#85858b] hover:text-[#ededed] rounded-lg bg-[#141415] border border-white/[0.08]"
                  aria-label="Close certificate"
                >
                  <X strokeWidth={1.5} className="w-4 h-4" />
                </button>
              </div>
            </div>

            {modalTab === 'diploma' ? (
              <>
                <div className="relative p-5 sm:p-8 rounded-xl border border-[#D4AF37]/60 bg-[#131417] text-center">
                  <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#e5a00d]/70" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#e5a00d]/70" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#e5a00d]/70" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#e5a00d]/70" />
                  <div className="border border-white/[0.08] rounded-lg p-5 sm:p-7 space-y-5 bg-[#141518]/80">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-left border-b border-white/[0.08] pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#19191b] border border-white/[0.1] flex items-center justify-center text-[#e5a00d] shrink-0">
                          <ShieldCheck strokeWidth={1.5} className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-mono text-[#e5a00d]">
                            {selectedCert.issuer_name || 'Coding Task Factory Academy'}
                          </p>
                          <p className="text-xs text-[#85858b]">Track: {selectedCert.category}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4cc38a]">
                        <CheckCircle2 strokeWidth={1.5} className="w-3.5 h-3.5" />
                        <span>Verified credential</span>
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-mono text-[#85858b]">
                        Certificate of Engineering Mastery
                      </p>
                      <p className="text-xs text-[#85858b]">Awarded to</p>
                      <p className="text-3xl sm:text-4xl font-medium text-[#ededed] py-1 font-serif">
                        {selectedCert.recipient_name || user?.full_name || 'Developer'}
                      </p>
                      <div className="w-44 h-px bg-white/[0.12] mx-auto" />
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-[#85858b]">For verified mastery in</p>
                      <h4 className="text-lg sm:text-xl font-medium text-[#ededed]">
                        {selectedCert.title}
                      </h4>
                      {selectedCert.summary && (
                        <p className="text-xs text-[#a1a1a6] max-w-2xl mx-auto leading-relaxed">
                          {selectedCert.summary}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center tabular-nums">
                      <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
                        <p className="text-[11px] font-mono text-[#85858b]">Standing</p>
                        <p className="text-xs font-medium text-[#4cc38a] mt-0.5">{selectedCert.grade}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
                        <p className="text-[11px] font-mono text-[#85858b]">Score</p>
                        <p className="text-xs font-medium text-[#ededed] mt-0.5">
                          {selectedCert.score_percent ?? 98}%
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
                        <p className="text-[11px] font-mono text-[#85858b]">Tasks</p>
                        <p className="text-xs font-medium text-[#ededed] mt-0.5">
                          {selectedCert.challenges_completed ?? 12}+ completed
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
                        <p className="text-[11px] font-mono text-[#85858b]">Lab time</p>
                        <p className="text-xs font-medium text-[#ededed] mt-0.5">
                          {selectedCert.completion_hours ?? 24} hours
                        </p>
                      </div>
                    </div>

                    {(selectedCert.skills_verified?.length ?? 0) > 0 && (
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {selectedCert.skills_verified?.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs px-2.5 py-0.5 rounded-md bg-[#19191b] text-[#a1a1a6] border border-white/[0.08]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 items-center gap-4 text-left font-mono text-xs text-[#85858b]">
                      <div className="space-y-1">
                        <p>
                          Issued: <span className="text-[#ededed]">{formatCertificateDate(selectedCert.issue_date)}</span>
                        </p>
                        <p>
                          ID: <span className="text-[#ededed]">{selectedCert.credential_id}</span>
                        </p>
                        <p className="flex items-center gap-1 text-[11px] text-[#4cc38a]">
                          <Lock strokeWidth={1.5} className="w-3 h-3" />
                          <span>
                            {selectedCert.credential_hash
                              ? `0x${selectedCert.credential_hash.slice(0, 20)}...`
                              : 'SHA-256 verified'}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-col items-center justify-center">
                        <VerificationQrCode
                          value={getVerificationUrl(selectedCert.credential_id)}
                          size={108}
                        />
                        <span className="text-[10px] text-[#85858b] mt-1.5">Scan to verify</span>
                      </div>

                      <SignatureMark
                        name={selectedCert.signatory_name || 'Dr. Aris Thorne'}
                        title={selectedCert.signatory_title || 'Chief Curriculum Architect'}
                        align="right"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 no-print">
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(selectedCert)}
                    disabled={downloadingPdfId === selectedCert.credential_id}
                    className="inline-flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors disabled:opacity-50"
                  >
                    <FileText strokeWidth={1.5} className="w-4 h-4" />
                    <span>
                      {downloadingPdfId === selectedCert.credential_id ? 'Rendering PDF' : 'Download PDF'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSvg(selectedCert)}
                    className="inline-flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors"
                  >
                    <Download strokeWidth={1.5} className="w-4 h-4 text-[#a1a1a6]" />
                    <span>Download SVG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors"
                  >
                    <Printer strokeWidth={1.5} className="w-4 h-4 text-[#a1a1a6]" />
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handlePlatformSelect(platform);
                      setModalTab('share');
                    }}
                    className="inline-flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors"
                  >
                    <Share2 strokeWidth={1.5} className="w-4 h-4 text-[#e5a00d]" />
                    <span>Share post</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-5 no-print">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['linkedin', 'instagram', 'facebook', 'whatsapp'] as SocialPlatform[]).map((p) => {
                    const meta = PLATFORM_META[p];
                    const active = platform === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => handlePlatformSelect(p)}
                        className={`flex items-center justify-center gap-2 px-3 h-9 rounded-lg text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#222225] text-[#ededed] border-[#e5a00d]/55'
                            : 'bg-[#141415] text-[#85858b] border-white/[0.08] hover:text-[#ededed]'
                        }`}
                      >
                        <PlatformBadgeIcon platform={p} className="w-3.5 h-3.5" />
                        <span>{meta.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[#a1a1a6]">{PLATFORM_META[platform].hint}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyVerifyUrl(selectedCert)}
                    className="inline-flex items-center gap-1.5 font-mono text-[#ededed] hover:text-[#e5a00d]"
                  >
                    <Copy strokeWidth={1.5} className="w-3 h-3" />
                    <span>Copy verify link</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-[#a1a1a6]">
                      {PLATFORM_META[platform].label} message
                    </label>
                    <div className="flex items-center gap-3 text-xs text-[#85858b] tabular-nums">
                      <span>{postDraft.length} chars</span>
                      <button
                        type="button"
                        onClick={() =>
                          setPostDraft(
                            buildSocialPostMessage(selectedCert, platform, user?.full_name)
                          )
                        }
                        className="inline-flex items-center gap-1 text-[#a1a1a6] hover:text-[#ededed]"
                      >
                        <RotateCcw strokeWidth={1.5} className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={9}
                    value={postDraft}
                    onChange={(e) => setPostDraft(e.target.value)}
                    className="w-full rounded-xl bg-[#141415] border border-white/[0.1] p-4 text-xs sm:text-sm text-[#ededed] leading-relaxed focus:outline-none focus:border-[#e5a00d] custom-scrollbar"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyPost}
                      className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors"
                    >
                      <Copy strokeWidth={1.5} className="w-3.5 h-3.5" />
                      <span>Copy message</span>
                    </button>

                    {platform === 'linkedin' && (
                      <>
                        <a
                          href={buildLinkedInFeedShareUrl(postDraft)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                        >
                          <PlatformBadgeIcon platform="linkedin" className="w-3.5 h-3.5" />
                          <span>Post on LinkedIn</span>
                        </a>
                        <a
                          href={buildLinkedInAddToProfileUrl(selectedCert)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                        >
                          <ExternalLink strokeWidth={1.5} className="w-3.5 h-3.5" />
                          <span>Add to profile</span>
                        </a>
                      </>
                    )}

                    {platform === 'instagram' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleExportCard('square')}
                          disabled={exportingCard}
                          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] disabled:opacity-50"
                        >
                          <ImageIcon strokeWidth={1.5} className="w-3.5 h-3.5" />
                          <span>{exportingCard ? 'Rendering' : 'Download 1080×1080 PNG'}</span>
                        </button>
                        <a
                          href="https://www.instagram.com/"
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => handleCopyPost()}
                          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                        >
                          <PlatformBadgeIcon platform="instagram" className="w-3.5 h-3.5" />
                          <span>Open Instagram</span>
                        </a>
                      </>
                    )}

                    {platform === 'facebook' && (
                      <>
                        <a
                          href={buildFacebookShareUrl(selectedCert.credential_id, postDraft)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                        >
                          <PlatformBadgeIcon platform="facebook" className="w-3.5 h-3.5" />
                          <span>Share on Facebook</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleExportCard('landscape')}
                          disabled={exportingCard}
                          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] disabled:opacity-50"
                        >
                          <ImageIcon strokeWidth={1.5} className="w-3.5 h-3.5" />
                          <span>Download 1200×630 PNG</span>
                        </button>
                      </>
                    )}

                    {platform === 'whatsapp' && (
                      <a
                        href={buildWhatsAppShareUrl(postDraft)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                      >
                        <PlatformBadgeIcon platform="whatsapp" className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {platform !== 'instagram' && platform !== 'facebook' && (
                      <button
                        type="button"
                        onClick={() => handleExportCard('landscape')}
                        disabled={exportingCard}
                        className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                      >
                        <ImageIcon strokeWidth={1.5} className="w-3.5 h-3.5" />
                        <span>PNG card</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(selectedCert)}
                      disabled={downloadingPdfId === selectedCert.credential_id}
                      className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08]"
                    >
                      <FileText strokeWidth={1.5} className="w-3.5 h-3.5 text-[#e5a00d]" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
