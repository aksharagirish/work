import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  CONFERENCE_EMAIL,
  CONVENOR_EMAIL,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { RevealSection } from './RevealSection';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Institutions', href: '#institutions' },
  { label: 'Partners', href: '#partners' },
  { label: 'Research Topics', href: '#topics' },
  { label: 'Call for Papers', href: '#call-for-papers' },
  { label: 'Guidelines', href: '#guidelines' },
  { label: 'Registration Fees', href: '#registration' },
  { label: 'Day 3 Pass', href: '#day-3-pass' },
  { label: 'Important Dates', href: '#dates' },
  { label: 'Organizing Committee', href: '#committee' },
  { label: 'Invited Speakers', href: '#speakers' },
  { label: 'Advisory Committee', href: '#advisory' },
];

export function ContactAndFooter() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => {
        setCopiedEmail((prev) => (prev === email ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly clickable
    }
  };

  return (
    <>
      {/* Contact and Registration */}
      <section
        id="contact"
        className="border-t border-slate-200 bg-[#F3F6FB] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#0B7A70] uppercase">
                  Contact & Registration
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
                  Connect with the Organizing Secretariat
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5B76]">
                  For inquiries regarding submissions, workshop participation, conference sessions, or Day 3 industry delegate passes, please reach out directly via email.
                </p>

                <div className="mt-8">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#07152F] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#102B5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19C6B5]"
                  >
                    Proceed to Registration
                    <ArrowUpRight className="h-4 w-4 text-[#73DCE8]" aria-hidden="true" />
                  </a>
                  <p className="mt-3 font-mono text-xs text-[#4A5B76]">
                    Official portal: mathcon.vercel.app
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-6">
                {/* Convenor Card */}
                <div className="rounded-sm border border-slate-200 bg-white p-7">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B7A70] uppercase">
                    Convenor
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#07152F]">
                    Dr. Tanushree Pandit
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5B76]">
                    Assistant Professor, DoM, CUSAT
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <a
                      href={`mailto:${CONVENOR_EMAIL}`}
                      className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#102B5C] hover:text-[#0B7A70] hover:underline underline-offset-4"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {CONVENOR_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONVENOR_EMAIL)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#17243A] transition-colors hover:border-[#102B5C] hover:bg-[#F3F6FB]"
                    >
                      {copiedEmail === CONVENOR_EMAIL ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0B7A70]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Conference Email Card */}
                <div className="rounded-sm border border-slate-200 bg-white p-7">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B7A70] uppercase">
                    Conference Email
                  </p>
                  <p className="mt-2 text-sm text-[#4A5B76]">
                    Official correspondence for IWCMPQC 2027
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <a
                      href={`mailto:${CONFERENCE_EMAIL}`}
                      className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#102B5C] hover:text-[#0B7A70] hover:underline underline-offset-4"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {CONFERENCE_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONFERENCE_EMAIL)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#17243A] transition-colors hover:border-[#102B5C] hover:bg-[#F3F6FB]"
                    >
                      {copiedEmail === CONFERENCE_EMAIL ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0B7A70]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#07152F] text-slate-300">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-white">
                IWCMPQC 2027
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                International Workshop and Conference on Mathematical Models for Post-Quantum Cryptography and its Applications
              </p>
              <p className="mt-4 font-mono text-xs text-[#73DCE8] tabular-nums">
                22–27 February 2027
              </p>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#73DCE8] uppercase">
                Jointly Organized By
              </h3>
              <div className="mt-4 space-y-4 text-xs leading-relaxed text-slate-300">
                <div>
                  <p className="font-medium text-white">
                    CMMQC, The Gandhigram Rural Institute (GRI)
                  </p>
                  <p>Deemed to be University, Dindigul · Workshop: 22–24 February 2027</p>
                </div>
                <div>
                  <p className="font-medium text-white">
                    Department of Mathematics, CUSAT
                  </p>
                  <p>Cochin University of Science and Technology, Kochi · Conference: 25–27 February 2027</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#73DCE8] uppercase">
                Quick Navigation
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-[#73DCE8]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2027 IWCMPQC 2027 · GRI Dindigul & CUSAT Kochi</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={`mailto:${CONVENOR_EMAIL}`}
                className="font-mono text-slate-300 hover:text-[#73DCE8]"
              >
                {CONVENOR_EMAIL}
              </a>
              <a
                href={`mailto:${CONFERENCE_EMAIL}`}
                className="font-mono text-slate-300 hover:text-[#73DCE8]"
              >
                {CONFERENCE_EMAIL}
              </a>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#19C6B5] hover:text-[#73DCE8]"
              >
                Registration Portal
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#07152F] text-[#73DCE8] shadow-md transition-all duration-200 hover:bg-[#102B5C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19C6B5] ${
          showBackToTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </>
  );
}
