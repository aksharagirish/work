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
      className={`inline-flex max-w-full flex-col items-center justify-center text-center ${
        compact ? 'px-2 py-1' : 'px-3 py-1.5'
      }`}
    >
      <span
        className={`font-display font-semibold tracking-tight text-[#0F2B66] leading-tight ${
          compact ? 'text-xs' : 'text-[15px]'
        }`}
      >
        {partner.displayLabel ?? partner.name}
      </span>
      {!compact && partner.subtitle && (
        <span className="mt-1 text-[11px] leading-snug text-[#4A5B75]">
          {partner.subtitle}
        </span>
      )}
    </div>
  );
}
