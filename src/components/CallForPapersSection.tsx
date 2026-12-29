import { ArrowUpRight, BookOpenCheck, FileText, Mail, ShieldCheck } from 'lucide-react';
import {
  CONFERENCE_EMAIL,
  PAPER_CATEGORIES,
  REGISTRATION_URL,
  TARGET_INDEXING,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

const TOP_ACCENT_STYLES = ['bg-[#07152F]', 'bg-[#102B5C]', 'bg-[#0B7A70]'];

export function CallForPapersSection() {
  return (
    <section
      id="call-for-papers"
      className="border-y border-slate-200/80 bg-[#F3F6FB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                Call for Papers
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                Submission Categories
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5B76]">
                Authors are invited to submit original manuscripts aligned with the conference themes across three peer-reviewed categories.
              </p>
            </div>
            <p className="font-mono text-xs text-[#4A5B76] tabular-nums">
              Abstract Deadline: <span className="font-semibold text-[#07152F]">7 February 2027</span>
            </p>
          </div>
        </RevealSection>

        {/* Three Submission Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PAPER_CATEGORIES.map((category, index) => (
            <RevealSection key={category.number} delayMs={index * 70}>
              <article className="flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-colors duration-200 hover:border-[#102B5C]/45">
                <div
                  className={`h-1.5 w-full ${TOP_ACCENT_STYLES[index] ?? 'bg-[#102B5C]'}`}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#0B7A70] uppercase">
                      Category {category.number}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#07152F] tabular-nums">
                      {category.pageLimit}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#07152F]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5B76]">{category.accentNote}</p>

                  <div className="mt-6 flex-1 border-t border-slate-100 pt-5 text-sm leading-[1.7] text-[#17243A]">
                    {category.summary && <p>{category.summary}</p>}
                    {category.items && (
                      <ul className="space-y-2.5">
                        {category.items.map((item) => (
                          <li key={item} className="flex items-baseline gap-2.5">
                            <span className="font-mono text-[11px] text-[#0B7A70]" aria-hidden="true">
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

        {/* Submission & Publication Guidelines */}
        <div id="guidelines" className="mt-20 border-t border-slate-300/70 pt-16">
          <RevealSection>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                  Submission and Publication Guidelines
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#07152F] sm:text-3xl">
                  Formatting, Peer Review & Indexing
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONFERENCE_EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-[#102B5C] whitespace-nowrap transition-colors hover:border-[#102B5C]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Submission Inquiries
                </a>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#07152F] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#102B5C]"
                >
                  Register Now
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#73DCE8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealSection>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <RevealSection delayMs={0}>
              <div className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-7">
                <div className="flex items-center justify-between">
                  <FileText className="h-5 w-5 text-[#102B5C]" aria-hidden="true" />
                  <span className="font-mono text-xs text-slate-400">01</span>
                </div>
                <h4 className="mt-5 font-display text-lg font-semibold text-[#07152F]">
                  Template and Language
                </h4>
                <p className="mt-3 text-sm leading-[1.7] text-[#17243A]">
                  Manuscripts must be in English and styled using standard{' '}
                  <strong className="font-semibold text-[#07152F]">Springer LNCS</strong> or{' '}
                  <strong className="font-semibold text-[#07152F]">IEEE</strong> templates.
                </p>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#4A5B76]">
                  LaTeX is strongly encouraged.
                </p>
              </div>
            </RevealSection>

            <RevealSection delayMs={70}>
              <div className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-7">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="h-5 w-5 text-[#102B5C]" aria-hidden="true" />
                  <span className="font-mono text-xs text-slate-400">02</span>
                </div>
                <h4 className="mt-5 font-display text-lg font-semibold text-[#07152F]">
                  Double-Blind Review
                </h4>
                <p className="mt-3 text-sm leading-[1.7] text-[#17243A]">
                  Submissions must be entirely anonymized without identity indicators.
                </p>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#4A5B76]">
                  Remove author names, affiliations, and acknowledgements from review drafts.
                </p>
              </div>
            </RevealSection>

            <RevealSection delayMs={140}>
              <div className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-7">
                <div className="flex items-center justify-between">
                  <BookOpenCheck className="h-5 w-5 text-[#102B5C]" aria-hidden="true" />
                  <span className="font-mono text-xs text-slate-400">03</span>
                </div>
                <h4 className="mt-5 font-display text-lg font-semibold text-[#07152F]">
                  Indexing
                </h4>
                <p className="mt-3 text-sm leading-[1.7] text-[#17243A]">
                  Accepted full papers will <strong className="font-semibold text-[#07152F]">target</strong> indexing inside:
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-[#17243A]">
                  {TARGET_INDEXING.map((db) => (
                    <li key={db} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-[#0B7A70]" aria-hidden="true">
                        —
                      </span>
                      <span>{db}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          </div>
        </div>
      </div>
    </section>
  );
}
