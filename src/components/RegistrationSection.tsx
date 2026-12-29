import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DAY3_TIERS,
  INDUSTRY_IMAGE,
  REGISTRATION_FEES,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { AdminDashboard } from './AdminDashboard';
import { RegistrationPortal } from './RegistrationPortal';
import { RevealSection } from './RevealSection';

export function RegistrationSection() {
  const [industryBgError, setIndustryBgError] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <>
      {/* 7. Registration Fees */}
      <section
        id="registration"
        className="bg-[#F4F7FA] bg-math-grid py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  06 · Registration Fees
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                  Workshop &amp; Conference Fees (INR)
                </h2>
              </div>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-sm bg-[#0F2B66] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3B7B]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4 text-[#7FE0EA]" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>

          <RevealSection delayMs={50}>
            <div className="mt-10 overflow-x-auto rounded-sm border border-slate-200 bg-white">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#081833] text-white">
                    <th
                      scope="col"
                      className="px-6 py-4 text-xs font-semibold tracking-[0.06em]"
                    >
                      Participant Category
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-right text-xs font-semibold tracking-[0.06em]"
                    >
                      Workshop
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-right text-xs font-semibold tracking-[0.06em]"
                    >
                      Conference
                    </th>
                    <th
                      scope="col"
                      className="bg-[#0E6E78] px-6 py-4 text-right text-xs font-semibold tracking-[0.06em]"
                    >
                      Both (Combined)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {REGISTRATION_FEES.map((row) => (
                    <tr
                      key={row.category}
                      className="transition-colors hover:bg-[#F4F7FA]/80"
                    >
                      <th
                        scope="row"
                        className="px-6 py-5 font-sans text-sm font-semibold text-[#081833] sm:text-base"
                      >
                        {row.category}
                      </th>
                      <td className="px-6 py-5 text-right font-mono text-sm font-medium text-[#142033] tabular-nums sm:text-base">
                        {row.workshop}
                      </td>
                      <td className="px-6 py-5 text-right font-mono text-sm font-medium text-[#142033] tabular-nums sm:text-base">
                        {row.conference}
                      </td>
                      <td className="bg-[#F4F7FA] px-6 py-5 text-right font-mono text-base font-semibold text-[#0F2B66] tabular-nums sm:text-lg">
                        {row.both}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#4A5B75]">
              Workshop: 22–24 February 2027 (GRI, Dindigul) · Conference: 25–27 February 2027 (CUSAT, Kochi) · Last date of registration: 31 January 2027 · External backup portal:{' '}
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#0E6E78] underline underline-offset-2 hover:text-[#081833]"
              >
                mathcon.vercel.app
              </a>
            </p>
          </RevealSection>

          <RegistrationPortal onOpenAdmin={() => setAdminOpen(true)} />
        </div>
      </section>

      {adminOpen && <AdminDashboard onClose={() => setAdminOpen(false)} />}

      {/* 8. Day 3 Exclusive Industry Session Pass */}
      <section
        id="day-3-pass"
        className="relative overflow-hidden bg-[#081833] py-20 text-white sm:py-28"
      >
        {!industryBgError && (
          <img
            src={INDUSTRY_IMAGE}
            alt="Etched glass cryptographic matrix symbolizing post-quantum industrial deployment"
            referrerPolicy="no-referrer"
            onError={() => setIndustryBgError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#081833]/92 via-[#081833]/85 to-[#081833]/95"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-5 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#7FE0EA]">
                  07 · Day 3 Industry Session Pass · 27.02.2027
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Day 3 Exclusive Industry Session Pass
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-slate-200/90 sm:text-base">
                  To encourage participation from corporate professionals, local researchers, and students specifically interested in applied industry insights, a separate single-day registration tier is available exclusively for Day 3 (27.02.2027).
                </p>
              </div>
              <p className="font-mono text-xs text-slate-300 lg:text-right shrink-0">
                Separate from regular registration
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {DAY3_TIERS.map((tier) => (
                <div
                  key={tier.category}
                  className="flex flex-col justify-between rounded-sm border border-white/18 bg-[#0B1F42]/75 p-7 backdrop-blur-xs"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {tier.category}
                    </h3>
                    <p className="mt-1.5 min-h-[1.25rem] text-xs text-slate-300">
                      {tier.subtitle ?? 'Single-day pass (27.02.2027)'}
                    </p>
                  </div>
                  <div className="mt-8 flex items-baseline justify-between border-t border-white/15 pt-5">
                    <span className="font-mono text-3xl font-semibold text-[#7FE0EA] tabular-nums">
                      {tier.fee}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-slate-300">
                      INR
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-300">
                Exclusively valid for Day 3 (27 February 2027) Industry Sessions at CUSAT, Kochi.
              </p>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1D8A99] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2CB1BC]"
              >
                Register for Day 3 Pass
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
