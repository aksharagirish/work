import { ArrowDownRight, ArrowUpRight, CalendarDays } from 'lucide-react';
import {
  ORGANIZING_PARTNERS,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { LogoAsset } from './LogoAsset';
import { SpirographMotif } from './SpirographMotif';

export function Hero() {
  const [gri, cusat] = ORGANIZING_PARTNERS;

  return (
    <section id="top" className="bg-white pt-16">
      {/* Clean White Official Jointly Organized By Header Strip (Brochure Page 1) */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
          <p className="text-center font-mono text-[11px] font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
            Jointly Organized By
          </p>
          <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
            {/* GRI */}
            <div className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-end md:gap-4 md:text-right">
              <div className="min-w-0 order-2 md:order-1 mt-2.5 md:mt-0">
                <p className="font-display text-sm font-semibold leading-snug text-[#0F2B66]">
                  CMMQC, The Gandhigram Rural Institute (GRI)
                </p>
                <p className="mt-0.5 text-xs text-[#4C5D78]">
                  Deemed to be University, Dindigul · Workshop: 22–24 Feb 2027
                </p>
              </div>
              <div className="order-1 md:order-2 flex h-16 w-28 shrink-0 items-center justify-center">
                <LogoAsset partner={gri} imgClassName="max-h-16" compact />
              </div>
            </div>

            {/* Vertical Divider with AND */}
            <div className="flex items-center justify-center gap-3 md:flex-col md:gap-2">
              <span className="h-px w-12 bg-slate-300 md:h-7 md:w-px" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#0F2B66]">
                AND
              </span>
              <span className="h-px w-12 bg-slate-300 md:h-7 md:w-px" aria-hidden="true" />
            </div>

            {/* CUSAT */}
            <div className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-start md:gap-4 md:text-left">
              <div className="flex h-16 w-28 shrink-0 items-center justify-center">
                <LogoAsset partner={cusat} imgClassName="max-h-16" compact />
              </div>
              <div className="min-w-0 mt-2.5 md:mt-0">
                <p className="font-display text-sm font-semibold leading-snug text-[#0F2B66]">
                  Department of Mathematics, CUSAT
                </p>
                <p className="mt-0.5 text-xs text-[#4C5D78]">
                  Cochin University of Science and Technology, Kochi · Conference: 25–27 Feb 2027
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Navy Hero Banner with Geometric Spirograph/Lattice Motif */}
      <div className="relative overflow-hidden bg-[#0F2B66] text-white">
        <SpirographMotif className="absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 text-[#36A9B8] sm:h-[580px] sm:w-[580px] lg:-right-16 lg:h-[640px] lg:w-[640px]" />
        <SpirographMotif className="hidden xl:block absolute -left-48 -bottom-48 h-[420px] w-[420px] text-[#36A9B8] opacity-35" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-22 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="animate-hero-in font-mono text-xs font-medium tracking-[0.2em] text-[#8FE3EE] uppercase">
              International Workshop and Conference
            </p>

            <h1 className="animate-hero-in animate-hero-delay-1 mt-5 font-display text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              Mathematical Models for Post-Quantum Cryptography and its Applications
            </h1>

            <div className="animate-hero-in animate-hero-delay-2 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-white/18 py-4 text-sm sm:text-base">
              <span className="font-mono font-semibold tracking-wider text-[#8FE3EE]">
                IWCMPQC 2027
              </span>
              <span className="hidden h-4 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 font-mono tabular-nums text-white">
                <CalendarDays className="h-4 w-4 text-[#36A9B8]" aria-hidden="true" />
                22–27 February 2027
              </span>
            </div>

            <div className="animate-hero-in animate-hero-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1D8A99] px-7 py-3.5 text-sm font-semibold tracking-wide text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#36A9B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE3EE]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 bg-[#0F2B66]/40 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-150 hover:border-[#8FE3EE] hover:text-[#8FE3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE3EE]"
              >
                Explore Conference
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Important Deadlines Banner */}
      <div className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          <div className="flex flex-col py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pr-8">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#1D8A99] uppercase">
              Last Date of Registration
            </span>
            <span className="mt-1 font-display text-lg font-bold text-[#0F2B66] tabular-nums sm:mt-0">
              31 January 2027
            </span>
          </div>
          <div className="flex flex-col py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pl-8">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#1D8A99] uppercase">
              Last Date of Abstract Submission
            </span>
            <span className="mt-1 font-display text-lg font-bold text-[#0F2B66] tabular-nums sm:mt-0">
              7 February 2027
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
