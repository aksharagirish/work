import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, CalendarDays } from 'lucide-react';
import {
  HERO_IMAGE,
  ORGANIZING_PARTNERS,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { HeroCountdown } from './CountdownTimer';
import { LogoAsset } from './LogoAsset';
import { MathLatticeCanvas } from './MathLatticeCanvas';

const UTILITY_METRICS = [
  { label: 'Workshop · GRI Dindigul', value: '22–24 Feb 2027' },
  { label: 'Conference · CUSAT Kochi', value: '25–27 Feb 2027' },
  { label: 'Registration Deadline', value: '31 Jan 2027' },
  { label: 'Abstract Deadline', value: '7 Feb 2027' },
];

export function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [gri, cusat] = ORGANIZING_PARTNERS;

  return (
    <section id="top" className="bg-[#081833] pt-16">
      {/* Main Full-Bleed Deep Navy Hero with Geometric Lattice Backdrop */}
      <div className="relative overflow-hidden bg-[#081833] text-white">
        {/* Generated mathematical lattice backdrop */}
        {!heroImgError && (
          <img
            src={HERO_IMAGE}
            alt="Geometric post-quantum cryptographic lattice visualization"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-90"
          />
        )}

        {/* Measured scrim ensuring impeccable typography legibility on the left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#081833] via-[#081833]/88 to-[#081833]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081833] via-transparent to-[#081833]/40"
        />

        {/* Subtle interactive mathematical network overlay */}
        <MathLatticeCanvas />

        {/* Whisper architectural coordinate lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-crypto-grid-dark opacity-45"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <p className="animate-hero-in font-mono text-xs font-medium tracking-[0.18em] text-[#7FE0EA]">
              International Workshop and Conference · IWCMPQC 2027
            </p>

            <h1 className="animate-hero-in animate-hero-delay-1 mt-5 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.09] tracking-[-0.02em] text-white">
              Mathematical Models for Post-Quantum Cryptography and its Applications
            </h1>

            <p className="animate-hero-in animate-hero-delay-2 mt-6 max-w-2xl text-[15px] leading-[1.7] text-slate-200/90 sm:text-base">
              Jointly organized by the Centre for Mathematical Modelling and Quantum Computing (CMMQC), The Gandhigram Rural Institute (GRI), Dindigul, and the Department of Mathematics, Cochin University of Science and Technology (CUSAT), Kochi.
            </p>

            <div className="animate-hero-in animate-hero-delay-2 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-100">
              <span className="inline-flex items-center gap-2 font-mono font-medium tabular-nums text-[#7FE0EA]">
                <CalendarDays className="h-4 w-4 text-[#2CB1BC]" aria-hidden="true" />
                22–27 February 2027
              </span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-200">
                Dindigul &amp; Kochi, India
              </span>
            </div>

            <div className="animate-hero-in animate-hero-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1D8A99] px-7 py-3.5 text-sm font-semibold tracking-wide text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2CB1BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FE0EA]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#081833]/50 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap backdrop-blur-xs transition-colors duration-150 hover:border-[#7FE0EA] hover:text-[#7FE0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FE0EA]"
              >
                Explore Conference
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <HeroCountdown />
          </div>
        </div>
      </div>

      {/* Jointly Organized By Official Emblem Ribbon */}
      <div className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
          <p className="text-center font-mono text-[11px] font-medium tracking-[0.18em] text-[#0E6E78] uppercase">
            Jointly Organized By
          </p>
          <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-10">
            {/* GRI */}
            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:justify-end sm:gap-4 sm:text-right">
              <div className="order-2 min-w-0 sm:order-1">
                <p className="font-display text-sm font-semibold leading-snug text-[#081833] sm:text-[15px]">
                  CMMQC, The Gandhigram Rural Institute (GRI)
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B75]">
                  Deemed to be University, Dindigul · Workshop: 22–24 Feb 2027
                </p>
              </div>
              <div className="order-1 flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-sm bg-white p-1 sm:order-2">
                <LogoAsset partner={gri} imgClassName="h-full w-full max-h-[70px]" compact />
              </div>
            </div>

            {/* Vertical Divider with AND */}
            <div className="flex items-center justify-center gap-3 md:flex-col md:gap-2">
              <span className="h-px w-12 bg-slate-200 md:h-6 md:w-px" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#0F2B66]">
                AND
              </span>
              <span className="h-px w-12 bg-slate-200 md:h-6 md:w-px" aria-hidden="true" />
            </div>

            {/* CUSAT */}
            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:justify-start sm:gap-4 sm:text-left">
              <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-sm bg-white p-1">
                <LogoAsset partner={cusat} imgClassName="h-full w-full max-h-[70px]" compact />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold leading-snug text-[#081833] sm:text-[15px]">
                  Department of Mathematics, CUSAT
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B75]">
                  Cochin University of Science and Technology, Kochi · Conference: 25–27 Feb 2027
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Utility Ribbon (4-column hairline-divided strip) */}
      <div className="border-y border-slate-200 bg-[#F4F7FA]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {UTILITY_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-5 sm:px-8 lg:px-7 ${
                idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-slate-200 lg:border-l-0' : ''}`}
            >
              <p className="text-[11px] font-medium tracking-[0.06em] text-[#4A5B75]">
                {item.label}
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-[#0F2B66] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
