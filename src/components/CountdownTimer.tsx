import { useEffect, useState } from 'react';

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

export const WORKSHOP_START_ISO = '2027-02-22T00:00:00+05:30';
export const CONFERENCE_START_ISO = '2027-02-25T00:00:00+05:30';

export function computeCountdown(targetIso: string): CountdownValues {
  const diff = Date.parse(targetIso) - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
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

export function useCountdown(targetIso: string): CountdownValues {
  const [state, setState] = useState<CountdownValues>(() => computeCountdown(targetIso));

  useEffect(() => {
    setState(computeCountdown(targetIso));
    const id = window.setInterval(() => {
      setState(computeCountdown(targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return state;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function HeroCountdown() {
  const [mode, setMode] = useState<'conference' | 'workshop'>('conference');
  const targetIso = mode === 'conference' ? CONFERENCE_START_ISO : WORKSHOP_START_ISO;
  const targetLabel =
    mode === 'conference'
      ? 'Conference begins · 25 Feb 2027 (IST)'
      : 'Workshop begins · 22 Feb 2027 (IST)';

  const countdown = useCountdown(targetIso);

  const segments = [
    { value: pad(countdown.days), label: 'Days' },
    { value: pad(countdown.hours), label: 'Hours' },
    { value: pad(countdown.minutes), label: 'Minutes' },
    { value: pad(countdown.seconds), label: 'Seconds' },
  ];

  return (
    <div
      className="animate-hero-in animate-hero-delay-3 mt-10 max-w-lg rounded-sm border border-white/15 bg-[#081833]/75 px-5 py-4 backdrop-blur-xs sm:px-6 sm:py-5"
      aria-live="off"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3">
        <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#7FE0EA]">
          {countdown.started
            ? mode === 'conference'
              ? 'IWCMPQC 2027 Conference Underway'
              : 'IWCMPQC 2027 Workshop Underway'
            : targetLabel}
        </p>

        <div
          role="tablist"
          aria-label="Choose countdown target"
          className="inline-flex items-center gap-0.5 rounded-sm border border-white/15 bg-white/5 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'conference'}
            onClick={() => setMode('conference')}
            className={`rounded-xs px-2 py-1 text-[10px] font-medium whitespace-nowrap transition-colors ${
              mode === 'conference'
                ? 'bg-[#1D8A99] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Conference
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'workshop'}
            onClick={() => setMode('workshop')}
            className={`rounded-xs px-2 py-1 text-[10px] font-medium whitespace-nowrap transition-colors ${
              mode === 'workshop'
                ? 'bg-[#1D8A99] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Workshop
          </button>
        </div>
      </div>

      {!countdown.started && (
        <div className="mt-4 grid grid-cols-4 divide-x divide-white/12 text-center">
          {segments.map((seg, i) => (
            <div key={seg.label} className="px-2">
              <p
                className={`font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
                  i === 3 ? 'text-[#7FE0EA]' : 'text-white'
                }`}
              >
                {seg.value}
              </p>
              <p className="mt-1 text-[10px] font-medium tracking-[0.08em] text-slate-300">
                {seg.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
