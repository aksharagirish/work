import { useState } from 'react';
import {
  ABOUT_IMAGE,
  APPLICATION_DOMAINS,
  ASSOCIATED_ORGANIZATIONS,
  INSTITUTIONS,
  MATHEMATICAL_FOUNDATIONS,
  ORGANIZING_PARTNERS,
} from '../data/conferenceData';
import { LogoAsset } from './LogoAsset';
import { RevealSection } from './RevealSection';

export function AboutAndInstitutions() {
  const [sculptureError, setSculptureError] = useState(false);
  const [gri, cusat] = ORGANIZING_PARTNERS;
  const topAssociations = ASSOCIATED_ORGANIZATIONS.slice(0, 4);
  const bottomAssociations = ASSOCIATED_ORGANIZATIONS.slice(4, 7);

  return (
    <>
      {/* 2. About Conference */}
      <section id="about" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Narrative Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                    01 · About the Conference
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-[#081833] sm:text-4xl lg:text-[2.6rem]">
                    Mathematical Foundations for the Post-Quantum Era
                  </h2>

                  <div className="my-7 h-px w-full bg-slate-200" aria-hidden="true" />

                  <p className="max-w-2xl text-[15px] leading-[1.82] text-[#142033] sm:text-base first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#0F2B66]">
                    IWCMPQC 2027 brings together global cryptographers, mathematicians, cybersecurity engineers, and industrial leaders to explore how foundational mathematical frameworks—including Linear Algebra, Abstract Algebra, Fuzzy Logic, Functional Analysis, Probability Theory, and Numerical Methods—solve complex security challenges in the post-quantum era, emphasizing next-generation cryptographic primitives, cryptanalysis, and practical deployments across Industrial Control Systems (ICS/SCADA), IoT, Smart Grids, Cloud/Edge networks, and automated manufacturing.
                  </p>
                </div>

                {/* Mathematical Frameworks & Applications Lists */}
                <div className="mt-10 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#0F2B66] uppercase">
                      Mathematical Frameworks
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#142033]">
                      {MATHEMATICAL_FOUNDATIONS.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[#1D8A99]" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#0F2B66] uppercase">
                      Application Domains
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#142033]">
                      {APPLICATION_DOMAINS.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[#1D8A99]" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Editorial Visual Plate */}
              <div className="flex flex-col lg:col-span-5">
                <figure className="flex flex-1 flex-col">
                  <div className="relative flex-1 min-h-[320px] overflow-hidden rounded-sm bg-[#081833]">
                    {!sculptureError ? (
                      <img
                        src={ABOUT_IMAGE}
                        alt="Abstract brushed steel and teal geometric topology sculpture representing mathematical cryptography"
                        referrerPolicy="no-referrer"
                        onError={() => setSculptureError(true)}
                        className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                      />
                    ) : (
                      <div className="flex h-full min-h-[320px] w-full items-center justify-center bg-crypto-grid-dark p-8 text-center">
                        <p className="font-display text-xl text-[#7FE0EA]">
                          Mathematical Models &amp; Quantum Security
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-slate-200 pt-2.5 text-xs text-[#4A5B75]">
                    <span className="font-display italic">
                      Fig. 1 — Geometric &amp; topological invariants underlying post-quantum cryptosystems
                    </span>
                    <span className="font-mono text-[11px] shrink-0 tabular-nums">
                      6 Days · 2 Campuses
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. Organizing Institutions & Associated Organizations */}
      <section
        id="institutions"
        className="border-y border-slate-200 bg-[#F4F7FA] bg-math-grid py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                02 · Organizing Institutions
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                Jointly Organized by Two Premier Institutions
              </h2>
            </div>

            {/* Jointly Organized By Lockup (with authentic /logos/ slots) */}
            <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-sm border border-slate-200 bg-white p-8 md:grid-cols-[1fr_auto_1fr] md:p-11">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-sm bg-white">
                  <LogoAsset partner={gri} imgClassName="h-full w-full max-h-[88px]" />
                </div>
                <h3 className="mt-4 max-w-sm font-display text-base font-semibold leading-snug text-[#081833]">
                  {gri.name}
                </h3>
                {gri.eventLine && (
                  <p className="mt-1.5 font-mono text-xs font-medium text-[#0E6E78] tabular-nums">
                    {gri.eventLine}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-center gap-4 md:flex-col md:gap-2.5">
                <span className="h-px w-14 bg-slate-200 md:h-14 md:w-px" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0F2B66]">
                  AND
                </span>
                <span className="h-px w-14 bg-slate-200 md:h-14 md:w-px" aria-hidden="true" />
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-sm bg-white">
                  <LogoAsset partner={cusat} imgClassName="h-full w-full max-h-[88px]" />
                </div>
                <h3 className="mt-4 max-w-sm font-display text-base font-semibold leading-snug text-[#081833]">
                  {cusat.name}
                </h3>
                {cusat.eventLine && (
                  <p className="mt-1.5 font-mono text-xs font-medium text-[#0E6E78] tabular-nums">
                    {cusat.eventLine}
                  </p>
                )}
              </div>
            </div>
          </RevealSection>

          {/* Four Institutional Profiles */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {INSTITUTIONS.map((inst, index) => (
              <RevealSection key={inst.code} delayMs={index * 50}>
                <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-7 transition-colors duration-150 hover:border-[#1D8A99]/60 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3.5">
                    <span className="text-xs font-medium text-[#0E6E78]">
                      {inst.highlightMeta}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#081833]">
                    {inst.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#4A5B75]">
                    {inst.role}
                  </p>
                  <div className="mt-4 space-y-2.5 text-sm leading-[1.72] text-[#142033]">
                    {inst.description.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  {inst.bullets && (
                    <ul className="mt-5 grid grid-cols-1 gap-1.5 border-t border-slate-100 pt-4 text-sm text-[#142033] sm:grid-cols-2">
                      {inst.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-baseline gap-2">
                          <span className="font-mono text-xs text-[#1D8A99]" aria-hidden="true">
                            ·
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </RevealSection>
            ))}
          </div>

          {/* In Association With */}
          <RevealSection delayMs={100}>
            <div className="mt-16 border-t border-slate-200 pt-12">
              <div className="text-center">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  In Association With
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#081833] sm:text-2xl">
                  Partner &amp; Associated Organizations
                </h3>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {topAssociations.map((partner) => {
                  const maxH =
                    partner.id === 'kireap'
                      ? 'max-h-10'
                      : partner.id === 'south-indian-bank'
                        ? 'max-h-14'
                        : 'max-h-12';
                  return (
                    <div
                      key={partner.id}
                      className="flex h-28 items-center justify-center rounded-sm border border-slate-200 bg-white px-6 py-4 text-center transition-colors hover:border-[#1D8A99]/60"
                    >
                      <LogoAsset partner={partner} imgClassName={`${maxH} w-auto`} />
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mx-auto lg:max-w-[75%]">
                {bottomAssociations.map((partner) => {
                  const maxH = partner.id === 'gccoss' ? 'max-h-20' : 'max-h-12';
                  return (
                    <div
                      key={partner.id}
                      className="flex h-28 items-center justify-center rounded-sm border border-slate-200 bg-white px-6 py-4 text-center transition-colors hover:border-[#1D8A99]/60"
                    >
                      <LogoAsset partner={partner} imgClassName={`${maxH} w-auto`} />
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
