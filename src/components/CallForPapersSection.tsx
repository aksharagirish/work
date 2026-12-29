import { ArrowUpRight, BookOpenCheck, FileText, Mail, ShieldCheck } from 'lucide-react';
import {
  CONFERENCE_EMAIL,
  PAPER_CATEGORIES,
  REGISTRATION_URL,
  TARGET_INDEXING,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

const TOP_ACCENT_STYLES = ['bg-[#0F2B66]', 'bg-[#1D8A99]', 'bg-[#36A9B8]'];

export function CallForPapersSection() {
  return (
    <section
      id="call-for-papers"
      className="border-y border-slate-200 bg-[#F5F7FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
                Call for Papers
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F2B66] sm:text-4xl">
                Submission Categories
              </h2>
            </div>
            <p className="font-mono text-xs text-[#4C5D78] tabular-nums">
              Abstract Deadline:{' '}
              <span className="font-semibold text-[#0F2B66]">7 February 2027</span>
            </p>
          </div>
        </RevealSection>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PAPER_CATEGORIES.map((category, index) => (
            <RevealSection key={category.number} delayMs={index * 65}>
              <article className="flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white">
                <div
                  className={`h-1.5 w-full ${TOP_ACCENT_STYLES[index] ?? 'bg-[#0F2B66]'}`}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1D8A99] uppercase">
                      Category {category.number}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0F2B66] tabular-nums">
                      {category.pageLimit}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#0F2B66]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4C5D78]">{category.accentNote}</p>
                  <div className="mt-5 flex-1 border-t border-slate-100 pt-5 text-sm leading-[1.7] text-[#1A2740]">
                    {category.summary && <p>{category.summary}</p>}
                    {category.items && (
                      <ul className="space-y-2.5">
                        {category.items.map((item) => (
                          <li key={item} className="flex items-baseline gap-2.5">
                            <span className="font-mono text-[11px] text-[#1D8A99]" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>

        <div id="guidelines" className="mt-16 border-t border-slate-300/70 pt-14">
          <RevealSection>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1D8A99] uppercase">
                  Submission & Publication Guidelines
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F2B66] sm:text-3xl">
                  Formatting, Review & Indexing
                </h3>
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
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#0F2B66] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#173A80]"
                >
                  Register Now
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8FE3EE]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealSection>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-slate-200 bg-white p-7">
              <div className="flex items-center justify-between">
                <FileText className="h-5 w-5 text-[#1D8A99]" aria-hidden="true" />
                <span className="font-mono text-xs text-slate-400">01</span>
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-[#0F2B66]">
                Template & Language
              </h4>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#1A2740]">
                Manuscripts must be in English and styled using standard{' '}
                <strong className="font-semibold text-[#0F2B66]">Springer LNCS</strong> or{' '}
                <strong className="font-semibold text-[#0F2B66]">IEEE</strong> templates. LaTeX is strongly encouraged.
              </p>
            </div>

            <div className="rounded-sm border border-slate-200 bg-white p-7">
              <div className="flex items-center justify-between">
                <ShieldCheck className="h-5 w-5 text-[#1D8A99]" aria-hidden="true" />
                <span className="font-mono text-xs text-slate-400">02</span>
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-[#0F2B66]">
                Double-Blind Review
              </h4>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#1A2740]">
                Submissions must be entirely anonymized without identity indicators, author names, affiliations, or acknowledgements.
              </p>
            </div>

            <div className="rounded-sm border border-slate-200 bg-white p-7">
              <div className="flex items-center justify-between">
                <BookOpenCheck className="h-5 w-5 text-[#1D8A99]" aria-hidden="true" />
                <span className="font-mono text-xs text-slate-400">03</span>
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-[#0F2B66]">
                Indexing
              </h4>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#1A2740]">
                Accepted full papers will <strong className="font-semibold text-[#0F2B66]">target</strong> indexing in:
              </p>
              <ul className="mt-2.5 space-y-1 text-sm text-[#1A2740]">
                {TARGET_INDEXING.map((db) => (
                  <li key={db} className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] text-[#1D8A99]" aria-hidden="true">
                      —
                    </span>
                    <span>{db}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
