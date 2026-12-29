import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ADVISORY_COMMITTEE,
  INVITED_SPEAKERS,
  ORGANIZING_LEADERSHIP,
  ORGANIZING_TEAM_MEMBERS,
  type SpeakerEntry,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

type SpeakerFilter = 'all' | 'International' | 'India';

function SpeakerAvatar({ speaker }: { speaker: SpeakerEntry }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (speaker.photoSrc && !imgFailed) {
    return (
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-slate-200 bg-[#07152F]">
        <img
          src={speaker.photoSrc}
          alt={`Official portrait of ${speaker.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#07152F] font-mono text-sm font-semibold tracking-wider text-[#73DCE8]"
    >
      {speaker.initials}
    </div>
  );
}

export function PeopleSection() {
  const [speakerFilter, setSpeakerFilter] = useState<SpeakerFilter>('all');
  const [query, setQuery] = useState('');

  const patrons = ORGANIZING_LEADERSHIP.filter(
    (g) => g.role === 'Chief Patron' || g.role === 'Patron'
  );
  const chairsAndSecretariat = ORGANIZING_LEADERSHIP.filter(
    (g) => g.role !== 'Chief Patron' && g.role !== 'Patron'
  );

  const filteredSpeakers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INVITED_SPEAKERS.filter((speaker) => {
      if (speakerFilter !== 'all' && speaker.region !== speakerFilter) return false;
      if (!q) return true;
      return (
        speaker.name.toLowerCase().includes(q) ||
        speaker.affiliation.toLowerCase().includes(q)
      );
    });
  }, [speakerFilter, query]);

  return (
    <>
      {/* 1. Organizing Committee */}
      <section id="committee" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Organizing Committee
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Leadership & Organizing Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5B76]">
                Conference patrons, chairs, secretariat, and organizing faculty members from Cochin University of Science and Technology (CUSAT).
              </p>
            </div>
          </RevealSection>

          {/* Tier 1: Patrons */}
          <RevealSection delayMs={40}>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {patrons.map((group) => (
                <div
                  key={group.role}
                  className="rounded-sm border border-[#102B5C]/20 bg-[#F3F6FB]/75 p-7 sm:p-8"
                >
                  <p className="font-mono text-[11px] font-semibold tracking-[0.15em] text-[#0B7A70] uppercase">
                    {group.role}
                  </p>
                  <div className="mt-3 space-y-2">
                    {group.members.map((member) => (
                      <div key={member.name}>
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-[#07152F]">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-sm text-[#4A5B76]">
                          {member.affiliation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          {/* Tier 2: Chairs & Secretariat */}
          <RevealSection delayMs={80}>
            <div className="mt-12">
              <p className="font-mono text-[11px] font-semibold tracking-[0.15em] text-[#102B5C] uppercase">
                Convenors, Secretariat & Collaboration
              </p>
              <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-slate-200 pt-8 md:grid-cols-2 lg:grid-cols-4">
                {chairsAndSecretariat.map((group) => (
                  <div
                    key={group.role}
                    className="flex flex-col border-b border-slate-200 pb-6"
                  >
                    <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B7A70] uppercase">
                      {group.role}
                    </p>
                    <div className="mt-3 space-y-3.5">
                      {group.members.map((member) => (
                        <div key={member.name}>
                          <h3 className="font-display text-lg font-semibold leading-snug text-[#07152F]">
                            {member.name}
                          </h3>
                          <p className="mt-0.5 text-sm leading-relaxed text-[#4A5B76]">
                            {member.affiliation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          {/* Tier 3: Organizing Team Members */}
          <RevealSection delayMs={120}>
            <div className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.15em] text-[#102B5C] uppercase">
                  Organizing Team Members
                </h3>
                <span className="text-xs text-[#4A5B76]">
                  All associated with DoM, CUSAT
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {ORGANIZING_TEAM_MEMBERS.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-sm border border-slate-200 bg-white p-5 transition-colors hover:border-[#102B5C]/40"
                  >
                    <p className="font-display text-[15px] font-semibold leading-snug text-[#07152F]">
                      {member.name}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5B76]">
                      {member.affiliation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 2. Invited Speakers */}
      <section
        id="speakers"
        className="border-y border-slate-200/80 bg-[#F3F6FB] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                  Invited Speakers
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                  Distinguished Speaker Directory
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5B76]">
                  14 invited scholars and practitioners from India and abroad. Initials-based academic monograms are shown where verified official portraits have not yet been supplied.
                </p>
              </div>

              {/* Filter & Search controls */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div
                  role="tablist"
                  aria-label="Filter invited speakers"
                  className="inline-flex items-center gap-1 rounded-sm border border-slate-200 bg-white p-1"
                >
                  {(
                    [
                      { id: 'all', label: 'All (14)' },
                      { id: 'International', label: 'International (2)' },
                      { id: 'India', label: 'India (12)' },
                    ] as { id: SpeakerFilter; label: string }[]
                  ).map((item) => {
                    const active = speakerFilter === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSpeakerFilter(item.id)}
                        className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B5C] ${
                          active
                            ? 'bg-[#07152F] text-white'
                            : 'text-[#17243A] hover:bg-[#F3F6FB]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter speaker or institution"
                    aria-label="Search invited speakers by name or institution"
                    className="h-9 w-full rounded-sm border border-slate-200 bg-white pl-9 pr-8 text-xs text-[#17243A] placeholder:text-slate-400 focus:border-[#102B5C] focus:outline-none sm:w-56"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear speaker search"
                      onClick={() => setQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#07152F]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </RevealSection>

          {filteredSpeakers.length === 0 ? (
            <div className="mt-12 rounded-sm border border-slate-200 bg-white p-10 text-center">
              <p className="text-sm text-[#4A5B76]">
                No speakers matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSpeakerFilter('all');
                }}
                className="mt-3 text-xs font-semibold text-[#0B7A70] underline underline-offset-4 hover:text-[#07152F]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSpeakers.map((speaker) => (
                <article
                  key={speaker.number}
                  className="flex items-start gap-4 rounded-sm border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#102B5C]/45"
                >
                  <SpeakerAvatar speaker={speaker} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#0B7A70] tabular-nums">
                        {speaker.number}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {speaker.region}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold leading-snug text-[#07152F]">
                      {speaker.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5B76]">
                      {speaker.affiliation}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Advisory Committee */}
      <section id="advisory" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                  Advisory Committee
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                  International & National Advisory Board
                </h2>
              </div>
              <p className="font-mono text-xs text-[#4A5B76] tabular-nums">
                18 Members
              </p>
            </div>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
            {ADVISORY_COMMITTEE.map((member) => (
              <div
                key={member.number}
                className="flex items-baseline gap-4 py-6 md:border-b md:border-slate-200 md:pr-8"
              >
                <span className="font-mono text-xs font-semibold text-[#0B7A70] tabular-nums shrink-0">
                  {member.number}.
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-semibold leading-snug text-[#07152F]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5B76]">
                    {member.affiliation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
