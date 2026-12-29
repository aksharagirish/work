import { useState } from 'react';
import {
  ABOUT_IMAGE,
  APPLICATION_DOMAINS,
  INSTITUTIONS,
  MATHEMATICAL_FOUNDATIONS,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

export function AboutAndInstitutions() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      {/* About the Conference */}
      <section id="about" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left editorial column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                    About the Conference
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                    Mathematical Rigor for the Post-Quantum Era
                  </h2>
                  <p className="mt-6 max-w-2xl text-base leading-[1.78] text-[#17243A] sm:text-[17px]">
                    IWCMPQC 2027 brings together global cryptographers, mathematicians, cybersecurity engineers, and industrial leaders to explore how foundational mathematical frameworks—including Linear Algebra, Abstract Algebra, Fuzzy Logic, Functional Analysis, Probability Theory, and Numerical Methods—solve complex security challenges in the post-quantum era, emphasizing next-generation cryptographic primitives, cryptanalysis, and practical deployments across Industrial Control Systems (ICS/SCADA), IoT, Smart Grids, Cloud/Edge networks, and automated manufacturing.
                  </p>
                </div>

                {/* Structured Scope Breakdown */}
                <div className="mt-10 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#102B5C] uppercase">
                      Mathematical Foundations
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm text-[#17243A]">
                      {MATHEMATICAL_FOUNDATIONS.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-[11px] text-[#0B7A70]" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#102B5C] uppercase">
                      Deployment Environments
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm text-[#17243A]">
                      {APPLICATION_DOMAINS.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-[11px] text-[#0B7A70]" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right visual monograph frame */}
              <div className="flex flex-col lg:col-span-5">
                <figure className="flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-[#07152F]">
                  <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#07152F]">
                    {!imgFailed ? (
                      <img
                        src={ABOUT_IMAGE}
                        alt="Abstract sculpted mathematical manifold representing algebraic and topological cryptography"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="bg-math-grid-dark flex h-full w-full items-center justify-center p-8 text-center">
                        <p className="font-mono text-xs tracking-widest text-[#73DCE8] uppercase">
                          Lattice · Topology · Algebra
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="border-t border-white/10 bg-[#07152F] px-5 py-4">
                    <p className="font-mono text-[11px] tracking-[0.12em] text-[#73DCE8] uppercase">
                      Research Focus
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Next-generation cryptographic primitives, cryptanalysis, and practical deployments bridging theory and operational security.
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Organizing Institutions */}
      <section
        id="institutions"
        className="border-t border-slate-200/80 bg-[#F3F6FB] bg-math-grid pt-20 pb-12 sm:pt-28 sm:pb-14"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Organizing Institutions
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Two Distinguished Institutions, One Shared Forum
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5B76]">
                Jointly convened by The Gandhigram Rural Institute (GRI) in Dindigul and Cochin University of Science and Technology (CUSAT) in Kochi across six days of workshops and conference sessions.
              </p>
            </div>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {INSTITUTIONS.map((inst, index) => (
              <RevealSection key={inst.code} delayMs={index * 60}>
                <article className="flex h-full flex-col overflow-hidden rounded-sm border border-slate-200/90 bg-white transition-colors duration-200 hover:border-[#102B5C]/40">
                  {inst.campusImageSrc && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-[#07152F]">
                      <img
                        src={inst.campusImageSrc}
                        alt={inst.campusImageAlt ?? `${inst.name} campus`}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.parentElement?.classList.add('hidden');
                        }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                      <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#0B7A70] uppercase">
                        {inst.highlightMeta}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {inst.code}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#07152F]">
                      {inst.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[#102B5C]">
                      {inst.role}
                    </p>

                    <div className="mt-5 space-y-3 text-sm leading-[1.7] text-[#17243A]">
                      {inst.description.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>

                    {inst.bullets && (
                      <ul className="mt-4 grid grid-cols-1 gap-1.5 border-t border-slate-100 pt-4 text-sm text-[#17243A] sm:grid-cols-2">
                        {inst.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-baseline gap-2">
                            <span className="font-mono text-[11px] text-[#0B7A70]" aria-hidden="true">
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
    </>
  );
}
