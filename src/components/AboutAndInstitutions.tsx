import {
  APPLICATION_DOMAINS,
  INSTITUTIONS,
  MATHEMATICAL_FOUNDATIONS,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

export function AboutAndInstitutions() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-[#F5F7FA] bg-math-grid py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
              About & Organizers
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F2B66] sm:text-4xl">
              About IWCMPQC 2027 & Hosting Institutions
            </h2>
          </div>

          {/* Lead card: About IWCMPQC 2027 */}
          <article className="mt-10 rounded-sm border border-slate-200 bg-white p-7 sm:p-10">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#1D8A99] uppercase">
              About IWCMPQC 2027
            </p>
            <p className="mt-4 max-w-4xl text-base leading-[1.8] text-[#1A2740]">
              IWCMPQC 2027 brings together global cryptographers, mathematicians, cybersecurity engineers, and industrial leaders to explore how foundational mathematical frameworks—including Linear Algebra, Abstract Algebra, Fuzzy Logic, Functional Analysis, Probability Theory, and Numerical Methods—solve complex security challenges in the post-quantum era, emphasizing next-generation cryptographic primitives, cryptanalysis, and practical deployments across Industrial Control Systems (ICS/SCADA), IoT, Smart Grids, Cloud/Edge networks, and automated manufacturing.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0F2B66] uppercase">
                  Mathematical Frameworks
                </h3>
                <ul className="mt-3.5 grid grid-cols-1 gap-y-2 text-sm text-[#1A2740] sm:grid-cols-2">
                  {MATHEMATICAL_FOUNDATIONS.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] text-[#1D8A99]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0F2B66] uppercase">
                  Post-Quantum Applications
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[#1A2740]">
                  {APPLICATION_DOMAINS.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] text-[#1D8A99]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </RevealSection>

        {/* 4 Concise Organizer Cards */}
        <div id="institutions" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {INSTITUTIONS.map((inst, index) => (
            <RevealSection key={inst.code} delayMs={index * 55}>
              <article className="flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-colors hover:border-[#1D8A99]/60">
                <div className="h-1 w-full bg-[#0F2B66]" aria-hidden="true" />
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3.5">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#1D8A99] uppercase">
                      {inst.highlightMeta}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {inst.code}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#0F2B66]">
                    {inst.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#1D8A99]">
                    {inst.role}
                  </p>
                  <div className="mt-4 space-y-2.5 text-sm leading-[1.7] text-[#1A2740]">
                    {inst.description.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  {inst.bullets && (
                    <ul className="mt-4 grid grid-cols-1 gap-1.5 border-t border-slate-100 pt-4 text-sm text-[#1A2740] sm:grid-cols-2">
                      {inst.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] text-[#1D8A99]" aria-hidden="true">
                            ·
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
