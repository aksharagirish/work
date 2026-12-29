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
  '01': 'Registration Deadline',
  '02': 'Abstract Deadline',
  '03': 'Workshop · GRI',
  '04': 'Conference · CUSAT',
};

const WORKSHOP_START_MS = Date.parse('2027-02-22T00:00:00+05:30');

function computeCountdown(): CountdownState {
  const diff = WORKSHOP_START_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    started: false,
  };
}

export function ImportantDatesSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown());

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(computeCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="dates"
      className="border-y border-slate-200 bg-[#F5F7FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
                Important Dates
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F2B66] sm:text-4xl">
                Conference Schedule & Deadlines
              </h2>
            </div>

            <div className="rounded-sm border border-[#0F2B66]/20 bg-white px-6 py-4">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#4C5D78] uppercase">
                {countdown.started
                  ? 'IWCMPQC 2027 Opening Date Reached'
                  : 'Countdown to Opening Date · 22 February 2027 (IST)'}
              </p>
              {!countdown.started && (
                <div className="mt-2 flex items-baseline gap-5 font-mono tabular-nums">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#0F2B66]">{pad(countdown.days)}</span>
                    <span className="text-[11px] text-[#4C5D78]">d</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#0F2B66]">{pad(countdown.hours)}</span>
                    <span className="text-[11px] text-[#4C5D78]">h</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#0F2B66]">{pad(countdown.minutes)}</span>
                    <span className="text-[11px] text-[#4C5D78]">m</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-[#1D8A99]">{pad(countdown.seconds)}</span>
                    <span className="text-[11px] text-[#4C5D78]">s</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </RevealSection>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-[21px] h-[2px] bg-gradient-to-r from-[#0F2B66] via-[#1D8A99] to-[#36A9B8]"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {IMPORTANT_DATES.map((entry, idx) => {
              const isEvent = idx >= 2;
              return (
                <RevealSection key={entry.step} delayMs={idx * 60}>
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center gap-3">
                      <span
                        className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm font-mono text-xs font-semibold tabular-nums ${
                          isEvent
                            ? 'bg-[#1D8A99] text-white'
                            : 'bg-[#0F2B66] text-[#8FE3EE]'
                        }`}
                      >
                        {entry.step}
                      </span>
                      <span className="h-px flex-1 bg-slate-300 lg:hidden" aria-hidden="true" />
                    </div>

                    <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-sm border border-slate-200 bg-white">
                      <div
                        className={`h-1 w-full ${isEvent ? 'bg-[#36A9B8]' : 'bg-[#0F2B66]'}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-1 flex-col p-6">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#4C5D78] uppercase">
                          {PHASE_LABELS[entry.step]}
                        </span>
                        <p className="mt-2 font-mono text-base font-semibold text-[#1D8A99] tabular-nums">
                          {entry.date}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#0F2B66]">
                          {entry.label}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4C5D78]">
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
