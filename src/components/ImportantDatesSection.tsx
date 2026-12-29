import { useEffect, useState } from 'react';
import { IMPORTANT_DATES } from '../data/conferenceData';
import { RevealSection } from './RevealSection';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

const PHASE_LABELS: Record<string, string> = {
  '01': 'Registration',
  '02': 'Submissions',
  '03': 'Workshop · GRI',
  '04': 'Conference · CUSAT',
};

// Target date-only opening of IWCMPQC 2027 Workshop: 22 February 2027 (00:00 IST, UTC+05:30)
const WORKSHOP_START_MS = Date.parse('2027-02-22T00:00:00+05:30');

function computeCountdown(): CountdownState {
  const diff = WORKSHOP_START_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, started: false };
}

export function ImportantDatesSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown());

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="dates"
      className="border-y border-slate-200/80 bg-[#F3F6FB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Important Dates
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Conference Schedule & Deadlines
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5B76]">
                Key registration, abstract submission, workshop, and conference dates for IWCMPQC 2027.
              </p>
            </div>

            {/* Live date-based countdown to Workshop opening date (no invented submission closing time) */}
            <div className="rounded-sm border border-[#102B5C]/20 bg-white px-6 py-4">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#4A5B76] uppercase">
                {countdown.started
                  ? 'IWCMPQC 2027 Opening Date Reached'
                  : 'Countdown to Opening Date · 22 February 2027 (IST)'}
              </p>
              {!countdown.started && (
                <div className="mt-2.5 flex items-baseline gap-5 font-mono tabular-nums">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#07152F]">
                      {pad(countdown.days)}
                    </span>
                    <span className="text-[11px] text-[#4A5B76]">d</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#07152F]">
                      {pad(countdown.hours)}
                    </span>
                    <span className="text-[11px] text-[#4A5B76]">h</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#07152F]">
                      {pad(countdown.minutes)}
                    </span>
                    <span className="text-[11px] text-[#4A5B76]">m</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#0B7A70]">
                      {pad(countdown.seconds)}
                    </span>
                    <span className="text-[11px] text-[#4A5B76]">s</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </RevealSection>

        {/* Elevated Responsive Timeline */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-[21px] h-[2px] bg-gradient-to-r from-[#07152F] via-[#102B5C] to-[#19C6B5]"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {IMPORTANT_DATES.map((entry, idx) => {
              const isEvent = idx >= 2;
              return (
                <RevealSection key={entry.step} delayMs={idx * 65}>
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center gap-3">
                      <span
                        className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border font-mono text-xs font-semibold tabular-nums ${
                          isEvent
                            ? 'border-[#0B7A70] bg-[#0B7A70] text-white'
                            : 'border-[#102B5C] bg-[#07152F] text-[#73DCE8]'
                        }`}
                      >
                        {entry.step}
                      </span>
                      <span className="h-px flex-1 bg-slate-300 lg:hidden" aria-hidden="true" />
                    </div>

                    <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-sm border border-slate-200 bg-white">
                      <div
                        className={`h-1 w-full ${isEvent ? 'bg-[#19C6B5]' : 'bg-[#102B5C]'}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-1 flex-col p-6">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#4A5B76] uppercase">
                          {PHASE_LABELS[entry.step]}
                        </span>
                        <p className="mt-2 font-mono text-base font-semibold text-[#0B7A70] tabular-nums">
                          {entry.date}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#07152F]">
                          {entry.label}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4A5B76]">
                          {entry.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
