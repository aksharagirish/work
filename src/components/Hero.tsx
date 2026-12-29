import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import {
  HERO_IMAGE,
  HIGHLIGHTS,
  ORGANIZING_PARTNERS,
  REGISTRATION_URL,
  type PartnerOrganization,
} from '../data/conferenceData';
import { MathLatticeCanvas } from './MathLatticeCanvas';

function HeroInstitutionBadge({ partner }: { partner: PartnerOrganization }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showLogo = Boolean(partner.logoSrc) && !imgFailed;

  return (
    <div className="flex items-center gap-3.5 min-w-0">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-white/95 px-1.5 py-1">
        {showLogo ? (
          <img
            src={partner.logoSrc}
            alt={partner.logoAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="font-mono text-[10px] font-bold tracking-tight text-[#07152F]">
            {partner.displayLabel}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-xs font-semibold tracking-wide text-white sm:text-[13px]">
          {partner.name}
        </p>
        <p className="truncate font-mono text-[10px] text-slate-300/90">
          {partner.id === 'gri'
            ? 'Workshop Host · Dindigul'
            : 'Conference Host · Kochi'}
        </p>
      </div>
    </div>
  );
}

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
        {/* Measured scrim ensuring crisp WCAG contrast over artwork */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07152F] via-[#07152F]/92 to-[#07152F]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07152F] via-transparent to-[#07152F]/60"
        />
        <MathLatticeCanvas />
      </div>

      {/* Institutional Co-Host Header Strip */}
      <div className="relative border-b border-white/10 bg-[#051026]/65 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 lg:px-10">
          <HeroInstitutionBadge partner={ORGANIZING_PARTNERS[0]} />
          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-white/15 sm:block shrink-0"
          />
          <HeroInstitutionBadge partner={ORGANIZING_PARTNERS[1]} />
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-24 lg:pb-24">
        <div className="max-w-3xl">
          <p className="animate-hero-in font-mono text-xs font-medium tracking-[0.2em] text-[#73DCE8] uppercase">
            International Workshop and Conference · 2027
          </p>

          <h1 className="animate-hero-in animate-hero-delay-1 mt-6 font-display text-[clamp(2.2rem,4.7vw,4.05rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-white">
            Mathematical Models for Post-Quantum Cryptography and its Applications
          </h1>

          <div className="animate-hero-in animate-hero-delay-2 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-white/15 py-4 text-sm sm:text-base">
            <span className="font-mono font-semibold tracking-[0.06em] text-[#19C6B5]">
              IWCMPQC 2027
            </span>
            <span className="hidden h-4 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 font-mono tabular-nums text-slate-100">
              <CalendarDays className="h-4 w-4 text-[#73DCE8]" aria-hidden="true" />
              22–27 February 2027
            </span>
          </div>

          {/* Jointly Organized By */}
          <div className="animate-hero-in animate-hero-delay-2 mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            <div className="border-t border-white/15 pt-4">
              <p className="font-mono text-[11px] font-medium tracking-[0.15em] text-[#73DCE8] uppercase">
                Workshop · 22–24 February 2027
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-100">
                CMMQC, The Gandhigram Rural Institute (GRI), Deemed to be University, Dindigul
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#19C6B5]" aria-hidden="true" />
                Dindigul, Tamil Nadu
              </p>
            </div>
            <div className="border-t border-white/15 pt-4">
              <p className="font-mono text-[11px] font-medium tracking-[0.15em] text-[#73DCE8] uppercase">
                Conference · 25–27 February 2027
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-100">
                Department of Mathematics, Cochin University of Science and Technology (CUSAT), Kochi
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-300">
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
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#07152F]/45 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-150 hover:border-[#73DCE8] hover:text-[#73DCE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73DCE8]"
            >
              Explore Conference
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-width Highlights Strip */}
      <div className="relative border-t border-white/12 bg-[#0B1D40]/95">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 sm:divide-y-0 sm:grid-cols-4 sm:divide-x px-5 sm:px-8 lg:px-10">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-center py-6 sm:py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 odd:pr-4 even:pl-4"
            >
              <span className="font-display text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                {item.value}
              </span>
              <span className="mt-1 font-mono text-[11px] font-medium tracking-[0.15em] text-[#73DCE8] uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
