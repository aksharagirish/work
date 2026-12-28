import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DAY3_TIERS,
  INDUSTRY_IMAGE,
  REGISTRATION_FEES,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

export function RegistrationSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="registration" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Regular Registration Fees */}
        <RevealSection>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Registration Fees
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Workshop & Conference Registration
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5B76]">
                All regular registration fees are listed in Indian Rupees (INR).
              </p>
            </div>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-[#07152F] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#102B5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19C6B5]"
            >
              Register Now
              <ArrowUpRight className="h-4 w-4 text-[#73DCE8]" aria-hidden="true" />
            </a>
          </div>
        </RevealSection>

        <RevealSection delayMs={60}>
          <div className="mt-10 overflow-x-auto rounded-sm border border-slate-200">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-[#07152F] text-white">
                  <th
                    scope="col"
                    className="py-4 px-6 font-mono text-xs font-semibold tracking-[0.12em] uppercase"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-6 text-right font-mono text-xs font-semibold tracking-[0.12em] uppercase"
                  >
                    Workshop
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-6 text-right font-mono text-xs font-semibold tracking-[0.12em] uppercase"
                  >
                    Conference
                  </th>
                  <th
                    scope="col"
                    className="bg-[#102B5C] py-4 px-6 text-right font-mono text-xs font-semibold tracking-[0.12em] text-[#73DCE8] uppercase"
                  >
                    Both
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {REGISTRATION_FEES.map((row) => (
                  <tr
                    key={row.category}
                    className="transition-colors hover:bg-[#F3F6FB]/75"
                  >
                    <th
                      scope="row"
                      className="py-5 px-6 font-display text-sm font-semibold text-[#07152F] sm:text-base"
                    >
                      {row.category}
                    </th>
                    <td className="py-5 px-6 text-right font-mono text-sm font-medium text-[#17243A] tabular-nums sm:text-base">
                      {row.workshop}
                    </td>
                    <td className="py-5 px-6 text-right font-mono text-sm font-medium text-[#17243A] tabular-nums sm:text-base">
                      {row.conference}
                    </td>
                    <td className="bg-[#F3F6FB]/65 py-5 px-6 text-right font-mono text-base font-semibold text-[#07152F] tabular-nums sm:text-lg">
                      {row.both}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[#4A5B76]">
            Workshop: 22–24 February 2027 (GRI, Dindigul) · Conference: 25–27 February 2027 (CUSAT, Kochi) · Last date of registration: 31 January 2027.
          </p>
        </RevealSection>

        {/* Day 3 Exclusive Registration – Industry Session Pass */}
        <div
          id="day-3-pass"
          className="relative mt-20 overflow-hidden rounded-sm bg-[#07152F] text-white"
        >
          {/* Subtle optical glass matrix backdrop */}
          <div className="absolute inset-0">
            {!imgFailed ? (
              <img
                src={INDUSTRY_IMAGE}
                alt="Abstract layered optical glass grid representing industrial cryptography deployment"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover opacity-35"
              />
            ) : (
              <div className="bg-math-grid-dark h-full w-full" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#07152F]/95 via-[#07152F]/85 to-[#102B5C]/85"
            />
          </div>

          <div className="relative p-7 sm:p-12 lg:p-14">
            <RevealSection>
              <div className="flex flex-col gap-4 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#73DCE8] uppercase">
                    Separate Single-Day Tier · 27 February 2027
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                    Day 3 Exclusive Registration – Industry Session Pass
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-slate-200 sm:text-base">
                    To encourage participation from corporate professionals, local researchers, and students specifically interested in applied industry insights, a separate single-day registration tier is available exclusively for Day 3 (27.02.2027).
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-300 lg:text-right shrink-0">
                  Separate from regular Workshop & Conference registration
                </span>
              </div>
            </RevealSection>

            {/* 3 Distinct Pricing Cards */}
            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {DAY3_TIERS.map((tier) => (
                <div
                  key={tier.category}
                  className="flex flex-col justify-between rounded-sm border border-white/15 bg-[#07152F]/75 p-7 backdrop-blur-xs transition-colors hover:border-[#19C6B5]/60"
                >
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      {tier.category}
                    </h4>
                    <p className="mt-1 min-h-[1.25rem] text-xs text-slate-300">
                      {tier.subtitle ?? 'Single-day access (27 February 2027)'}
                    </p>
                  </div>
                  <div className="mt-7 border-t border-white/10 pt-5 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-3xl font-semibold text-[#19C6B5] tabular-nums">
                      {tier.fee}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-slate-300 uppercase">
                      INR
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-300">
                Valid exclusively for Day 3 Industry Sessions on 27 February 2027 at CUSAT, Kochi.
              </p>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#19C6B5] px-6 py-3 text-sm font-semibold text-[#07152F] whitespace-nowrap transition-colors duration-150 hover:bg-[#73DCE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73DCE8]"
              >
                Register for Day 3 Pass
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
