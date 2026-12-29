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
    <div className="flex items-center justify-center rounded-sm border border-slate-200 bg-white px-6 py-5">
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
  const hasHostLogos = ORGANIZING_PARTNERS.some((p) => Boolean(p.logoSrc));
  const hasAssociatedLogos = ASSOCIATED_ORGANIZATIONS.some((p) => Boolean(p.logoSrc));

  return (
    <section
      id="partners"
      className="border-b border-slate-200/80 bg-[#F3F6FB] bg-math-grid pb-20 pt-2 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="border-t border-slate-300/70 pt-14">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#0B7A70] uppercase">
                Institutional Partners & Associated Organizations
              </h2>
              <p className="text-xs text-[#4A5B76]">
                IWCMPQC 2027
              </p>
            </div>

            {hasHostLogos ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {ORGANIZING_PARTNERS.map((partner) => (
                  <div key={partner.id} className="flex flex-col items-center gap-3 text-center">
                    <AuthenticLogoImage partner={partner} className="max-h-20" />
                    <p className="font-display text-sm font-semibold text-[#07152F]">
                      {partner.name}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm leading-relaxed text-[#17243A]">
                <span className="font-semibold text-[#07152F]">
                  {ORGANIZING_PARTNERS[0].name}
                </span>
                <span className="mx-3 text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#07152F]">
                  {ORGANIZING_PARTNERS[1].name}
                </span>
              </p>
            )}

            <div className="mt-8 border-t border-slate-200/80 pt-7">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#4A5B76] uppercase">
                Associated Organizations
              </p>

              {hasAssociatedLogos ? (
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
                  {ASSOCIATED_ORGANIZATIONS.map((org) => (
                    <AuthenticLogoImage
                      key={org.id}
                      partner={org}
                      className="max-h-12"
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-[#102B5C]">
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
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
