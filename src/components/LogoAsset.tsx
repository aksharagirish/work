import { useState } from 'react';
import type { PartnerOrganization } from '../data/conferenceData';

interface LogoAssetProps {
  partner: PartnerOrganization;
  imgClassName?: string;
  compact?: boolean;
}

export function LogoAsset({
  partner,
  imgClassName = 'max-h-14',
  compact = false,
}: LogoAssetProps) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={partner.logoSrc}
        alt={partner.logoAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${imgClassName} max-w-full object-contain`}
      />
    );
  }

  return (
    <div
      className={`inline-flex max-w-full flex-col items-center justify-center rounded-sm border border-[#0F2B66]/15 bg-[#F5F7FA] text-center ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2.5'
      }`}
    >
      <span
        className={`font-display font-bold tracking-tight text-[#0F2B66] leading-tight ${
          compact ? 'text-[11px]' : 'text-sm'
        }`}
      >
        {partner.displayLabel ?? partner.name}
      </span>
      {!compact && partner.subtitle && (
        <span className="mt-0.5 text-[10px] leading-snug text-[#4C5D78]">
          {partner.subtitle}
        </span>
      )}
    </div>
  );
}
