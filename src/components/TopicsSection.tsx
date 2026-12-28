import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { RESEARCH_TOPICS, type TopicTrack } from '../data/conferenceData';
import { RevealSection } from './RevealSection';
import { TopicGlyph } from './TopicGlyph';

const TRACK_FILTERS: { id: TopicTrack; label: string; count: number }[] = [
  { id: 'all', label: 'All Topics', count: 11 },
  { id: 'algebra', label: 'Algebra & Cryptography', count: 3 },
  { id: 'analysis', label: 'Analysis & Spectral', count: 4 },
  { id: 'models', label: 'Models & Data', count: 4 },
];

export function TopicsSection() {
  const [activeTrack, setActiveTrack] = useState<TopicTrack>('all');
  const [expandedTopic, setExpandedTopic] = useState<string | null>('02');

  const filteredTopics = useMemo(() => {
    if (activeTrack === 'all') return RESEARCH_TOPICS;
    return RESEARCH_TOPICS.filter((topic) => topic.track === activeTrack);
  }, [activeTrack]);

  return (
    <section id="topics" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Topics to be Covered
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Eleven Core Research Themes
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5B76]">
                Filter by mathematical discipline or select any topic to inspect its notation and core focus areas.
              </p>
            </div>

            {/* Interactive Track Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter research topics by mathematical area"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-slate-200 bg-[#F3F6FB] p-1"
            >
              {TRACK_FILTERS.map((filter) => {
                const isSelected = activeTrack === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTrack(filter.id)}
                    className={`rounded-sm px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B5C] ${
                      isSelected
                        ? 'bg-[#07152F] text-white'
                        : 'text-[#17243A] hover:bg-white/70 hover:text-[#07152F]'
                    }`}
                  >
                    {filter.label}{' '}
                    <span
                      className={`font-mono tabular-nums ${
                        isSelected ? 'text-[#73DCE8]' : 'text-slate-400'
                      }`}
                    >
                      ({filter.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealSection>

        {/* Topics Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const isExpanded = expandedTopic === topic.number;
            return (
              <article
                key={topic.number}
                className={`flex flex-col rounded-sm border transition-colors duration-200 ${
                  isExpanded
                    ? 'border-[#102B5C] bg-[#F3F6FB]/75'
                    : 'border-slate-200 bg-white hover:border-[#19C6B5]/70'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedTopic((prev) => (prev === topic.number ? null : topic.number))
                  }
                  className="flex flex-1 flex-col p-6 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#102B5C]"
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <span className="font-mono text-2xl font-medium tracking-tight text-[#102B5C] tabular-nums">
                      {topic.number}.
                    </span>
                    <TopicGlyph
                      number={topic.number}
                      className="h-11 w-11 shrink-0 text-[#102B5C]/80"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#07152F]">
                    {topic.title}
                  </h3>

                  <div className="mt-4 flex w-full items-center justify-between gap-2 pt-3 border-t border-slate-200/70">
                    <span className="text-xs text-[#4A5B76]">{topic.trackLabel}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#0B7A70]">
                      {isExpanded ? 'Hide' : 'Details'}
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200/80 bg-white/80 px-6 py-4">
                    <p className="font-mono text-xs text-[#102B5C]">{topic.symbol}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4A5B76]">
                      {topic.keywords.join(' · ')}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
