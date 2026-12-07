import React from 'react';
import { SIGNATURE_STROKES } from '../../utils/signatureStrokes';

interface SignatureMarkProps {
  name?: string;
  title?: string;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

/** Calligraphic fountain-pen signatory block for verified diplomas. */
export const SignatureMark: React.FC<SignatureMarkProps> = ({
  name = 'Dr. Aris Thorne',
  title = 'Chief Curriculum Architect',
  align = 'right',
  className = '',
}) => {
  const alignClasses =
    align === 'right'
      ? 'sm:items-end sm:text-right'
      : align === 'center'
      ? 'items-center text-center'
      : 'items-start text-left';

  return (
    <div className={`flex flex-col items-start text-left ${alignClasses} ${className}`}>
      <div className="pb-1 border-b border-white/[0.14] inline-block">
        <svg
          viewBox={SIGNATURE_STROKES.viewBox}
          className="w-40 h-10 text-[#f3f3f5]"
          fill="none"
          aria-hidden="true"
        >
          {SIGNATURE_STROKES.primary.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke="currentColor"
              strokeWidth={idx === 0 || idx === 3 ? 2.1 : 1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          <circle
            cx={SIGNATURE_STROKES.dot.cx}
            cy={SIGNATURE_STROKES.dot.cy}
            r={SIGNATURE_STROKES.dot.r}
            fill="currentColor"
          />
          <path
            d={SIGNATURE_STROKES.flourish}
            stroke="#e5a00d"
            strokeOpacity={0.75}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="text-[#ededed] font-sans font-medium text-xs mt-1.5">{name}</p>
      <p className="text-[11px] text-[#85858b] font-sans">{title}</p>
    </div>
  );
};
