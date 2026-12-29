import { useState } from 'react';
import {
  ASSOCIATED_ORGANIZATIONS,
  ORGANIZING_PARTNERS,
  type PartnerOrganization,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

function AuthenticLogoImage({
  partner,
  className,
}: {
  partner: PartnerOrganization;
  className: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!partner.logoSrc || imgFailed) {
    return null;
  }

  return (
    <div className="flex w-full items-center justify-center rounded-sm border border-slate-200 bg-white px-6 py-5">
      <img
        src={partner.logoSrc}
        alt={partner.logoAlt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} max-w-full object-contain`}
      />
    </div>
  );
}

export function PartnersSection() {
  const hasAssociatedLogos = ASSOCIATED_ORGANIZATIONS.some((p) => Boolean(p.logoSrc));

  return (
    <section
      id="partners"
      className="border-b border-slate-200/80 bg-[#F3F6FB] bg-math-grid pb-20 pt-2 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          {/* Jointly Organized By */}
          <div className="border-t border-slate-300/70 pt-14">
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#0B7A70] uppercase">
              Jointly Organized By
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {ORGANIZING_PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="flex flex-col items-center text-center"
                >
                  {partner.logoSrc && (
                    <div className="mb-4 w-full max-w-[300px]">
                      <AuthenticLogoImage partner={partner} className="max-h-24" />
                    </div>
                  )}
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#07152F]">
                    {partner.name}
                  </h3>
                  {partner.subtitle && (
                    <p className="mt-1.5 font-mono text-xs font-medium text-[#0B7A70] tabular-nums">
                      {partner.subtitle}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* In Association With */}
          <div className="mt-14 border-t border-slate-200/90 pt-12">
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#0B7A70] uppercase">
              In Association With
            </h2>

            {hasAssociatedLogos ? (
              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
                {ASSOCIATED_ORGANIZATIONS.map((org) => (
                  <AuthenticLogoImage
                    key={org.id}
                    partner={org}
                    className="max-h-14"
                  />
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-[#102B5C]">
                {ASSOCIATED_ORGANIZATIONS.map((org, idx) => (
                  <span key={org.id}>
                    <span className="font-medium">{org.name}</span>
                    {idx < ASSOCIATED_ORGANIZATIONS.length - 1 && (
                      <span className="mx-3 text-slate-400" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            )}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
