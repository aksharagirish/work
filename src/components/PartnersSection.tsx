import {
  ASSOCIATED_ORGANIZATIONS,
  ORGANIZING_PARTNERS,
} from '../data/conferenceData';
import { LogoAsset } from './LogoAsset';
import { RevealSection } from './RevealSection';

export function PartnersSection() {
  const [gri, cusat] = ORGANIZING_PARTNERS;
  const topRow = ASSOCIATED_ORGANIZATIONS.slice(0, 4);
  const bottomRow = ASSOCIATED_ORGANIZATIONS.slice(4, 7);

  return (
    <section
      id="partners"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* A. Jointly Organized By */}
        <RevealSection>
          <div className="text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
              Jointly Organized By
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F2B66] sm:text-3xl">
              Organizing Institutions
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-sm border border-slate-200 bg-[#F5F7FA] p-8 md:grid-cols-[1fr_auto_1fr] md:p-10">
            {/* GRI */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-24 w-full max-w-[260px] items-center justify-center rounded-sm border border-slate-200 bg-white px-5 py-3">
                <LogoAsset partner={gri} imgClassName="max-h-16" />
              </div>
              <h3 className="mt-4 max-w-sm font-display text-base font-semibold leading-snug text-[#0F2B66]">
                {gri.name}
              </h3>
              {gri.eventLine && (
                <p className="mt-1.5 font-mono text-xs font-medium text-[#1D8A99] tabular-nums">
                  {gri.eventLine}
                </p>
              )}
            </div>

            {/* Vertical Divider with AND */}
            <div className="flex items-center justify-center gap-4 md:flex-col md:gap-3">
              <span className="h-px w-16 bg-slate-300 md:h-16 md:w-px" aria-hidden="true" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#0F2B66]">
                AND
              </span>
              <span className="h-px w-16 bg-slate-300 md:h-16 md:w-px" aria-hidden="true" />
            </div>

            {/* CUSAT */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-24 w-full max-w-[260px] items-center justify-center rounded-sm border border-slate-200 bg-white px-5 py-3">
                <LogoAsset partner={cusat} imgClassName="max-h-16" />
              </div>
              <h3 className="mt-4 max-w-sm font-display text-base font-semibold leading-snug text-[#0F2B66]">
                {cusat.name}
              </h3>
              {cusat.eventLine && (
                <p className="mt-1.5 font-mono text-xs font-medium text-[#1D8A99] tabular-nums">
                  {cusat.eventLine}
                </p>
              )}
            </div>
          </div>
        </RevealSection>

        {/* B. In Association With (4 on top, 3 centered below on desktop) */}
        <RevealSection delayMs={80}>
          <div className="mt-16 border-t border-slate-200 pt-14">
            <div className="text-center">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
                In Association With
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0F2B66] sm:text-2xl">
                Partner & Associated Organizations
              </h3>
            </div>

            {/* Top Row: 4 logos */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {topRow.map((partner) => (
                <div
                  key={partner.id}
                  className="flex h-28 flex-col items-center justify-center rounded-sm border border-slate-200 bg-[#F5F7FA] px-5 py-4 text-center transition-colors hover:border-[#1D8A99]/60"
                >
                  <LogoAsset partner={partner} imgClassName="max-h-14" />
                </div>
              ))}
            </div>

            {/* Bottom Row: 3 logos centered on desktop */}
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:mx-auto lg:max-w-[76%]">
              {bottomRow.map((partner) => (
                <div
                  key={partner.id}
                  className="flex h-28 flex-col items-center justify-center rounded-sm border border-slate-200 bg-[#F5F7FA] px-5 py-4 text-center transition-colors hover:border-[#1D8A99]/60"
                >
                  <LogoAsset partner={partner} imgClassName="max-h-14" />
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
