import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { RESEARCH_TOPICS, type TopicTrack } from '../data/conferenceData';
import { RevealSection } from './RevealSection';
import { TopicGlyph } from './TopicGlyph';

const TRACK_FILTERS: { id: TopicTrack; label: string; count: number }[] = [
  { id: 'all', label: 'All Topics', count: 11 },
  { id: 'algebra', label: 'Algebra & Crypto', count: 3 },
  { id: 'analysis', label: 'Analysis & Spectral', count: 4 },
  { id: 'models', label: 'Models & Data', count: 4 },
];

export function TopicsSection() {
  const [activeTrack, setActiveTrack] = useState<TopicTrack>('all');
  const [expandedSet, setExpandedSet] = useState<Set<string>>(() => new Set(['02']));

  const filteredTopics = useMemo(() => {
    if (activeTrack === 'all') return RESEARCH_TOPICS;
    return RESEARCH_TOPICS.filter((topic) => topic.track === activeTrack);
  }, [activeTrack]);

  const allExpanded =
    filteredTopics.length > 0 &&
    filteredTopics.every((t) => expandedSet.has(t.number));

  const toggleTopic = (num: string) => {
    setExpandedSet((prev) => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allExpanded) setExpandedSet(new Set());
    else setExpandedSet(new Set(filteredTopics.map((t) => t.number)));
  };

  return (
    <section id="topics" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
                Topics to be Covered
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F2B66] sm:text-4xl">
                Eleven Core Research Themes
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label="Filter research topics by mathematical area"
                className="flex flex-wrap items-center gap-1 rounded-sm border border-slate-200 bg-[#F5F7FA] p-1"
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
                      className={`rounded-sm px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#0F2B66] text-white'
                          : 'text-[#1A2740] hover:bg-white hover:text-[#0F2B66]'
                      }`}
                    >
                      {filter.label}{' '}
                      <span
                        className={`font-mono tabular-nums ${
                          isSelected ? 'text-[#8FE3EE]' : 'text-slate-400'
                        }`}
                      >
                        ({filter.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleAll}
                className="inline-flex w-fit items-center justify-center rounded-sm border border-slate-200 bg-white px-3.5 py-2 font-mono text-[11px] font-medium text-[#0F2B66] whitespace-nowrap transition-colors hover:border-[#0F2B66] hover:bg-[#F5F7FA]"
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            </div>
          </div>
        </RevealSection>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const isExpanded = expandedSet.has(topic.number);
            return (
              <article
                key={topic.number}
                className={`flex flex-col overflow-hidden rounded-sm border transition-colors duration-200 ${
                  isExpanded
                    ? 'border-[#0F2B66] bg-[#F5F7FA]'
                    : 'border-slate-200 bg-white hover:border-[#1D8A99]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`h-[2px] w-full ${
                    isExpanded ? 'bg-[#1D8A99]' : 'bg-transparent'
                  }`}
                />
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleTopic(topic.number)}
                  className="flex flex-1 flex-col p-6 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F2B66]"
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <span className="font-mono text-2xl font-semibold tracking-tight text-[#0F2B66] tabular-nums">
                      {topic.number}.
                    </span>
                    <TopicGlyph
                      number={topic.number}
                      className="h-11 w-11 shrink-0 text-[#0F2B66]/80"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#0F2B66]">
                    {topic.title}
                  </h3>

                  <div className="mt-auto flex w-full items-center justify-between gap-2 pt-5 border-t border-slate-200/80">
                    <span className="text-xs text-[#4C5D78]">{topic.trackLabel}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#1D8A99]">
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
                  <div className="border-t border-slate-200 bg-white px-6 py-4">
                    <p className="font-mono text-xs font-medium text-[#0F2B66]">
                      {topic.symbol}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4C5D78]">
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
