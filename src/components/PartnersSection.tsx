import { useState } from 'react';
import {
  ASSOCIATED_ORGANIZATIONS,
  ORGANIZING_PARTNERS,
  type PartnerOrganization,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

function PartnerLogoSlot({
  partner,
  variant,
}: {
  partner: PartnerOrganization;
  variant: 'host' | 'associated';
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(partner.logoSrc) && !imgFailed;

  if (variant === 'host') {
    return (
      <div className="flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-white px-8 py-9 text-center transition-colors duration-200 hover:border-[#102B5C]/40 sm:px-10 sm:py-11">
        <div className="flex h-24 w-full max-w-[280px] items-center justify-center">
          {showImage ? (
            <img
              src={partner.logoSrc}
              alt={partner.logoAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-20 max-w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-bold tracking-[0.06em] text-[#07152F]">
                {partner.displayLabel ?? partner.name}
              </span>
              <span className="mt-2 h-px w-12 bg-[#19C6B5]" aria-hidden="true" />
            </div>
          )}
        </div>
        <h3 className="mt-5 font-display text-base font-semibold leading-snug text-[#07152F] sm:text-lg">
          {partner.name}
        </h3>
        {partner.subtitle && (
          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#4A5B76]">
            {partner.subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-24 w-full flex-col items-center justify-center rounded-sm border border-slate-200 bg-white px-4 py-3 text-center transition-colors duration-200 hover:border-[#19C6B5]/70">
      {showImage ? (
        <img
          src={partner.logoSrc}
          alt={partner.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="max-h-14 max-w-full object-contain"
        />
      ) : (
        <span className="font-display text-sm font-semibold leading-tight tracking-tight text-[#102B5C] sm:text-[15px]">
          {partner.name}
        </span>
      )}
    </div>
  );
}

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Institutional Partners & Associates
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Hosting Universities & Associated Organizations
              </h2>
            </div>
            <p className="font-mono text-xs text-[#4A5B76]">
              2 Host Institutions · 7 Associated Organizations
            </p>
          </div>
        </RevealSection>

        {/* Primary Organizing Universities */}
        <RevealSection delayMs={60}>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ORGANIZING_PARTNERS.map((partner) => (
              <PartnerLogoSlot key={partner.id} partner={partner} variant="host" />
            ))}
          </div>
        </RevealSection>

        {/* Associated Organizations */}
        <RevealSection delayMs={110}>
          <div className="mt-12 border-t border-slate-200 pt-10">
            <p className="text-center font-mono text-[11px] font-semibold tracking-[0.16em] text-[#4A5B76] uppercase">
              Associated Organizations
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              {ASSOCIATED_ORGANIZATIONS.map((org) => (
                <div
                  key={org.id}
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(25%-0.75rem)] lg:w-[calc((100%-6rem)/7)]"
                >
                  <PartnerLogoSlot partner={org} variant="associated" />
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
