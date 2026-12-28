import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { HERO_IMAGE, HIGHLIGHTS, REGISTRATION_URL } from '../data/conferenceData';
import { MathLatticeCanvas } from './MathLatticeCanvas';

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#07152F] pt-16 text-white"
    >
      {/* Background artwork layer with graceful fallback */}
      <div className="absolute inset-0 bg-[#07152F]">
        {!imageFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Abstract multi-dimensional geometric lattice structure representing post-quantum cryptography"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="animate-subtle-drift h-full w-full object-cover object-right opacity-85"
          />
        ) : (
          <div className="bg-math-grid-dark h-full w-full opacity-90" />
        )}
        {/* Measured scrim ensuring >= 7:1 text contrast on the left & clean edge blending */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07152F] via-[#07152F]/90 to-[#07152F]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07152F] via-transparent to-[#07152F]/55"
        />
        <MathLatticeCanvas />
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24 sm:pb-20 lg:px-10 lg:pt-28 lg:pb-24">
        <div className="max-w-3xl">
          <p className="animate-hero-in font-mono text-xs font-medium tracking-[0.18em] text-[#73DCE8] uppercase">
            International Workshop and Conference · 2027
          </p>

          <h1 className="animate-hero-in animate-hero-delay-1 mt-5 font-display text-[clamp(2.1rem,4.6vw,3.95rem)] font-semibold leading-[1.09] tracking-[-0.025em] text-white">
            Mathematical Models for Post-Quantum Cryptography and its Applications
          </h1>

          <div className="animate-hero-in animate-hero-delay-2 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-white/15 py-4 text-sm sm:text-base">
            <span className="font-mono font-semibold tracking-wide text-[#19C6B5]">
              IWCMPQC 2027
            </span>
            <span className="hidden h-4 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 font-mono tabular-nums text-slate-100">
              <CalendarDays className="h-4 w-4 text-[#73DCE8]" aria-hidden="true" />
              22–27 February 2027
            </span>
          </div>

          {/* Jointly Organized By */}
          <div className="animate-hero-in animate-hero-delay-2 mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
            <div className="border-t border-white/15 pt-3.5">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#73DCE8] uppercase">
                Workshop · 22–24 February 2027
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                CMMQC, The Gandhigram Rural Institute (GRI), Deemed to be University, Dindigul
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#19C6B5]" aria-hidden="true" />
                Dindigul, Tamil Nadu
              </p>
            </div>
            <div className="border-t border-white/15 pt-3.5">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#73DCE8] uppercase">
                Conference · 25–27 February 2027
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                Department of Mathematics, Cochin University of Science and Technology (CUSAT), Kochi
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#19C6B5]" aria-hidden="true" />
                Kochi, Kerala
              </p>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="animate-hero-in animate-hero-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#19C6B5] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#07152F] whitespace-nowrap transition-colors duration-150 hover:bg-[#73DCE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73DCE8]"
            >
              Register Now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#07152F]/40 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-150 hover:border-[#73DCE8] hover:text-[#73DCE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73DCE8]"
            >
              Explore Conference
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-width Highlights Strip */}
      <div className="relative border-t border-white/12 bg-[#0B1D40]/90">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 sm:divide-y-0 sm:grid-cols-4 sm:divide-x px-5 sm:px-8 lg:px-10">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-center py-6 sm:py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 odd:pr-4 even:pl-4"
            >
              <span className="font-display text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                {item.value}
              </span>
              <span className="mt-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[#73DCE8] uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
