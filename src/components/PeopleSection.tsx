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

function SpeakerMonogram({ speaker }: { speaker: SpeakerEntry }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (speaker.photoSrc && !imgFailed) {
    return (
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-sm border border-slate-200 bg-[#081833]">
        <img
          src={speaker.photoSrc}
          alt={`Portrait of ${speaker.name}`}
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
      className="bg-monogram-lattice flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-[#0F2B66]/20 font-display text-lg font-semibold tracking-wider text-[#7FE0EA]"
    >
      {speaker.initials}
    </div>
  );
}

export function PeopleSection() {
  const [speakerFilter, setSpeakerFilter] = useState<SpeakerFilter>('all');
  const [query, setQuery] = useState('');

  const intlCount = INVITED_SPEAKERS.filter((s) => s.region === 'International').length;
  const indiaCount = INVITED_SPEAKERS.filter((s) => s.region === 'India').length;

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
      {/* 10. Organizing Committee */}
      <section
        id="committee"
        className="border-y border-slate-200 bg-[#F4F7FA] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                09 · Organizing Committee
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                Leadership &amp; Organizing Team
              </h2>
            </div>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {patrons.map((group) => (
              <div
                key={group.role}
                className="rounded-sm border border-[#0F2B66]/20 bg-white p-7 sm:p-8"
              >
                <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#0E6E78]">
                  {group.role}
                </p>
                {group.members.map((member) => (
                  <div key={member.name} className="mt-3">
                    <h3 className="font-display text-2xl font-semibold text-[#081833]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5B75]">{member.affiliation}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 border-t border-slate-200 pt-8 md:grid-cols-2 lg:grid-cols-4">
            {chairsAndSecretariat.map((group) => (
              <div
                key={group.role}
                className="rounded-sm border border-slate-200 bg-white p-6"
              >
                <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#0E6E78]">
                  {group.role}
                </p>
                <div className="mt-3.5 space-y-3.5">
                  {group.members.map((member) => (
                    <div key={member.name}>
                      <h3 className="font-display text-base font-semibold leading-snug text-[#081833]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4A5B75]">
                        {member.affiliation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#0F2B66] uppercase">
              Organizing Team Members · DoM, CUSAT
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ORGANIZING_TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="rounded-sm border border-slate-200 bg-white p-5"
                >
                  <p className="font-display text-[15px] font-semibold text-[#081833]">
                    {member.name}
                  </p>
                  <p className="mt-1 text-xs text-[#4A5B75]">{member.affiliation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Invited Speakers */}
      <section id="speakers" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  10 · Invited Speakers
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                  Distinguished Speaker Directory
                </h2>
                <p className="mt-2.5 text-sm text-[#4A5B75]">
                  Official monogram placeholders are displayed until verified speaker portraits are provided.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div
                  role="tablist"
                  aria-label="Filter invited speakers"
                  className="inline-flex items-center gap-1 rounded-sm border border-slate-200 bg-[#F4F7FA] p-1"
                >
                  {(
                    [
                      { id: 'all', label: `All (${INVITED_SPEAKERS.length})` },
                      { id: 'International', label: `International (${intlCount})` },
                      { id: 'India', label: `India (${indiaCount})` },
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
                        className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'bg-[#0F2B66] text-white'
                            : 'text-[#142033] hover:bg-white'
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
                    className="h-9 w-full rounded-sm border border-slate-200 bg-white pl-9 pr-8 text-xs text-[#142033] placeholder:text-slate-400 focus:border-[#0F2B66] focus:outline-none sm:w-56"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear speaker search"
                      onClick={() => setQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F2B66]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </RevealSection>

          {filteredSpeakers.length === 0 ? (
            <div className="mt-10 rounded-sm border border-slate-200 bg-[#F4F7FA] p-10 text-center">
              <p className="text-sm text-[#4A5B75]">
                No speakers matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSpeakerFilter('all');
                }}
                className="mt-3 text-xs font-semibold text-[#0E6E78] underline underline-offset-4 hover:text-[#081833]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSpeakers.map((speaker) => (
                <article
                  key={speaker.number}
                  className="flex items-start gap-4 rounded-sm border border-slate-200 bg-[#F4F7FA]/60 p-6 transition-colors hover:border-[#1D8A99]"
                >
                  <SpeakerMonogram speaker={speaker} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2 text-[11px] text-[#4A5B75]">
                      <span className="font-mono font-semibold text-[#0E6E78] tabular-nums">
                        {speaker.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{speaker.region}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#081833]">
                      {speaker.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5B75]">
                      {speaker.affiliation}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 12. Advisory Committee */}
      <section
        id="advisory"
        className="border-y border-slate-200 bg-[#F4F7FA] bg-math-grid py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  11 · Advisory Committee
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                  International &amp; National Advisory Board
                </h2>
              </div>
              <p className="font-mono text-xs text-[#4A5B75] tabular-nums">
                {ADVISORY_COMMITTEE.length} Members
              </p>
            </div>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 bg-white md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
            {ADVISORY_COMMITTEE.map((member) => (
              <div
                key={member.number}
                className="flex items-baseline gap-4 px-6 py-5 md:border-b md:border-slate-200 md:odd:border-r lg:odd:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <span className="font-mono text-xs font-medium text-[#0E6E78] tabular-nums shrink-0">
                  {member.number}.
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-semibold leading-snug text-[#081833]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#4A5B75]">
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
