import { ArrowUpRight } from 'lucide-react';
import {
  DAY3_TIERS,
  REGISTRATION_FEES,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';
import { SpirographMotif } from './SpirographMotif';

export function RegistrationSection() {
  return (
    <section id="registration" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
                Registration Fees
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F2B66] sm:text-4xl">
                Workshop & Conference Fees (INR)
              </h2>
            </div>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-[#0F2B66] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#173A80]"
            >
              Register Now
              <ArrowUpRight className="h-4 w-4 text-[#8FE3EE]" aria-hidden="true" />
            </a>
          </div>
        </RevealSection>

        <RevealSection delayMs={50}>
          <div className="mt-10 overflow-x-auto rounded-sm border border-slate-200">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F2B66] text-white">
                  <th scope="col" className="px-6 py-4 font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-4 text-right font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                    Workshop
                  </th>
                  <th scope="col" className="px-6 py-4 text-right font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                    Conference
                  </th>
                  <th scope="col" className="bg-[#1D8A99] px-6 py-4 text-right font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                    Both
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {REGISTRATION_FEES.map((row) => (
                  <tr key={row.category} className="transition-colors hover:bg-[#F5F7FA]">
                    <th scope="row" className="px-6 py-5 font-display text-sm font-semibold text-[#0F2B66] sm:text-base">
                      {row.category}
                    </th>
                    <td className="px-6 py-5 text-right font-mono text-sm font-medium text-[#1A2740] tabular-nums sm:text-base">
                      {row.workshop}
                    </td>
                    <td className="px-6 py-5 text-right font-mono text-sm font-medium text-[#1A2740] tabular-nums sm:text-base">
                      {row.conference}
                    </td>
                    <td className="bg-[#F5F7FA] px-6 py-5 text-right font-mono text-base font-bold text-[#0F2B66] tabular-nums sm:text-lg">
                      {row.both}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3.5 text-xs text-[#4C5D78]">
            Workshop: 22–24 February 2027 (GRI, Dindigul) · Conference: 25–27 February 2027 (CUSAT, Kochi) · Last date of registration: 31 January 2027.
          </p>
        </RevealSection>

        {/* Day 3 Exclusive Industry Session Pass */}
        <div
          id="day-3-pass"
          className="relative mt-16 overflow-hidden rounded-sm bg-[#0F2B66] p-7 text-white sm:p-12"
        >
          <SpirographMotif className="absolute -right-28 -top-24 h-[380px] w-[380px] text-[#36A9B8] opacity-40" />

          <div className="relative">
            <div className="flex flex-col gap-4 border-b border-white/15 pb-7 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#8FE3EE] uppercase">
                  Separate Single-Day Tier · 27.02.2027
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Day 3 Exclusive Industry Session Pass
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-slate-200 sm:text-base">
                  To encourage participation from corporate professionals, local researchers, and students specifically interested in applied industry insights, a separate single-day registration tier is available exclusively for Day 3 (27.02.2027).
                </p>
              </div>
              <span className="font-mono text-xs text-slate-200/90 lg:text-right shrink-0">
                Separate from regular registration
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {DAY3_TIERS.map((tier) => (
                <div
                  key={tier.category}
                  className="flex flex-col justify-between rounded-sm border border-white/20 bg-white/8 p-6 backdrop-blur-xs"
                >
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      {tier.category}
                    </h4>
                    <p className="mt-1 min-h-[1.25rem] text-xs text-slate-200/90">
                      {tier.subtitle ?? 'Single-day pass (27.02.2027)'}
                    </p>
                  </div>
                  <div className="mt-6 flex items-baseline justify-between border-t border-white/15 pt-4">
                    <span className="font-mono text-3xl font-semibold text-[#8FE3EE] tabular-nums">
                      {tier.fee}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-slate-200 uppercase">
                      INR
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-200/90">
                Exclusively valid for Day 3 (27 February 2027) Industry Sessions at CUSAT, Kochi.
              </p>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1D8A99] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#36A9B8]"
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
