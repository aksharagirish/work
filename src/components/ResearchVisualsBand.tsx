import { useState } from 'react';
import { RESEARCH_VISUAL_PILLARS, type ResearchVisualPillar } from '../data/conferenceData';
import { RevealSection } from './RevealSection';

function PillarCard({ pillar }: { pillar: ResearchVisualPillar }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-sm border border-white/12 bg-[#0B1D40]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07152F]">
        {!imgFailed ? (
          <img
            src={pillar.imageSrc}
            alt={pillar.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-math-grid-dark flex h-full w-full items-center justify-center p-6 text-center">
            <span className="font-mono text-xs tracking-[0.14em] text-[#73DCE8] uppercase">
              {pillar.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B1D40]/90 to-transparent"
        />
      </div>
      <figcaption className="flex flex-1 flex-col p-6">
        <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#73DCE8] uppercase tabular-nums">
          Pillar {pillar.number}
        </span>
        <h3 className="mt-2 font-display text-lg font-semibold text-white">
          {pillar.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {pillar.caption}
        </p>
      </figcaption>
    </figure>
  );
}

export function ResearchVisualsBand() {
  return (
    <section className="bg-[#07152F] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#73DCE8] uppercase">
              Interdisciplinary Scope
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Three Converging Scientific Pillars
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Bridging foundational mathematical theory, quantum technologies, and deployed cryptographic resilience.
            </p>
          </div>
        </RevealSection>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {RESEARCH_VISUAL_PILLARS.map((pillar, index) => (
            <RevealSection key={pillar.number} delayMs={index * 70}>
              <PillarCard pillar={pillar} />
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
