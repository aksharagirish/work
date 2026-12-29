import { ArrowUpRight, Mail } from 'lucide-react';
import {
  CONFERENCE_EMAIL,
  PAPER_CATEGORIES,
  REGISTRATION_URL,
  TARGET_INDEXING,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

export function CallForPapersSection() {
  return (
    <>
      {/* 5. Call for Papers */}
      <section
        id="call-for-papers"
        className="border-t border-slate-200 bg-[#F4F7FA] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  04 · Call for Papers
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                  Paper &amp; Poster Submission Categories
                </h2>
              </div>
              <p className="font-mono text-xs text-[#4A5B75] tabular-nums">
                Abstract Submission Deadline:{' '}
                <span className="font-semibold text-[#0F2B66]">7 February 2027</span>
              </p>
            </div>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PAPER_CATEGORIES.map((category, index) => (
              <RevealSection key={category.number} delayMs={index * 60}>
                <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-8 transition-colors hover:border-[#1D8A99]/60">
                  <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                    <span className="font-mono text-xs font-medium text-[#0E6E78]">
                      Category {category.number}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0F2B66] tabular-nums">
                      {category.pageLimit}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-[#081833]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#4A5B75]">
                    {category.accentNote}
                  </p>
                  <div className="mt-6 flex-1 border-t border-slate-100 pt-5 text-sm leading-[1.72] text-[#142033]">
                    {category.summary && <p>{category.summary}</p>}
                    {category.items && (
                      <ul className="space-y-2.5">
                        {category.items.map((item) => (
                          <li key={item} className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs text-[#1D8A99]" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Submission Guidelines */}
      <section
        id="guidelines"
        className="border-y border-slate-200 bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  05 · Submission Guidelines
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                  Formatting, Review &amp; Publication
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONFERENCE_EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0F2B66] whitespace-nowrap transition-colors hover:border-[#0F2B66]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Submission Inquiries
                </a>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#0F2B66] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3B7B]"
                >
                  Register Now
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7FE0EA]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="py-8 md:pr-8">
              <p className="font-mono text-xs font-medium text-[#0E6E78]">01</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#081833]">
                Template &amp; Language
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#142033]">
                Manuscripts must be in English and styled using standard{' '}
                <strong className="font-semibold text-[#081833]">Springer LNCS</strong> or{' '}
                <strong className="font-semibold text-[#081833]">IEEE</strong> templates. LaTeX is strongly encouraged.
              </p>
            </div>

            <div className="py-8 md:px-8">
              <p className="font-mono text-xs font-medium text-[#0E6E78]">02</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#081833]">
                Double-Blind Review
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#142033]">
                Submissions must be entirely anonymized without identity indicators, author names, affiliations, or acknowledgements.
              </p>
            </div>

            <div className="py-8 md:pl-8">
              <p className="font-mono text-xs font-medium text-[#0E6E78]">03</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#081833]">
                Target Indexing
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#142033]">
                Accepted full papers will <strong className="font-semibold text-[#081833]">target</strong> indexing in:
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#142033]">
                {TARGET_INDEXING.map((db) => (
                  <li key={db} className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#1D8A99]" aria-hidden="true">
                      —
                    </span>
                    <span>{db}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
