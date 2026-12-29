import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  CONFERENCE_EMAIL,
  CONVENOR_EMAIL,
  ORGANIZING_PARTNERS,
  REGISTRATION_URL,
} from '../data/conferenceData';
import { LogoAsset } from './LogoAsset';
import { RevealSection } from './RevealSection';

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Conference', href: '#about' },
  { label: 'Institutions', href: '#institutions' },
  { label: 'Topics Covered', href: '#topics' },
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
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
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
      {/* 13. Contact Information */}
      <section id="contact" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealSection>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
                  12 · Contact Information
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#081833] sm:text-4xl">
                  Organizing Secretariat
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-[#4A5B75] sm:text-base">
                  For inquiries regarding paper submissions, workshop participation, conference sessions, or Day 3 industry delegate passes, please reach out directly to the Organizing Secretariat.
                </p>

                <div className="mt-9">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#0F2B66] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3B7B]"
                  >
                    Register Now
                    <ArrowUpRight className="h-4 w-4 text-[#7FE0EA]" aria-hidden="true" />
                  </a>
                  <p className="mt-3 font-mono text-xs text-[#4A5B75]">
                    Official registration portal: mathcon.vercel.app
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-6">
                <div className="rounded-sm border border-slate-200 bg-[#F4F7FA]/60 p-7">
                  <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#0E6E78]">
                    Convenor
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#081833]">
                    Dr. Tanushree Pandit
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4A5B75]">
                    Asst. Professor, DoM, CUSAT
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                    <a
                      href={`mailto:${CONVENOR_EMAIL}`}
                      className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#0F2B66] hover:text-[#0E6E78] hover:underline underline-offset-4"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {CONVENOR_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONVENOR_EMAIL)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#142033] transition-colors hover:border-[#0F2B66]"
                    >
                      {copiedEmail === CONVENOR_EMAIL ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0E6E78]" aria-hidden="true" />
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

                <div className="rounded-sm border border-slate-200 bg-[#F4F7FA]/60 p-7">
                  <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#0E6E78]">
                    Conference Email
                  </p>
                  <p className="mt-1.5 text-sm text-[#4A5B75]">
                    Official correspondence for IWCMPQC 2027
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                    <a
                      href={`mailto:${CONFERENCE_EMAIL}`}
                      className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#0F2B66] hover:text-[#0E6E78] hover:underline underline-offset-4"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {CONFERENCE_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONFERENCE_EMAIL)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#142033] transition-colors hover:border-[#0F2B66]"
                    >
                      {copiedEmail === CONFERENCE_EMAIL ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0E6E78]" aria-hidden="true" />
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

      {/* Deep Navy Institutional Footer */}
      <footer className="bg-[#081833] text-slate-200">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-white">
                IWCMPQC 2027
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                International Workshop and Conference on Mathematical Models for Post-Quantum Cryptography and its Applications
              </p>
              <p className="mt-4 font-mono text-xs text-[#7FE0EA] tabular-nums">
                22–27 February 2027 · Dindigul &amp; Kochi, India
              </p>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#7FE0EA] uppercase">
                Jointly Organized By
              </h3>
              <div className="mt-4 space-y-4 text-xs leading-relaxed text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-white p-1">
                    <LogoAsset partner={ORGANIZING_PARTNERS[0]} imgClassName="h-full w-full max-h-9" compact />
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      CMMQC, The Gandhigram Rural Institute (GRI)
                    </p>
                    <p>Deemed to be University, Dindigul · 22–24 February 2027</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-white p-1">
                    <LogoAsset partner={ORGANIZING_PARTNERS[1]} imgClassName="h-full w-full max-h-9" compact />
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      Department of Mathematics, CUSAT
                    </p>
                    <p>Cochin University of Science and Technology, Kochi · 25–27 February 2027</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#7FE0EA] uppercase">
                Sections
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-[#7FE0EA]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2027 IWCMPQC 2027 · GRI Dindigul &amp; CUSAT Kochi</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={`mailto:${CONVENOR_EMAIL}`} className="font-mono hover:text-[#7FE0EA]">
                {CONVENOR_EMAIL}
              </a>
              <a href={`mailto:${CONFERENCE_EMAIL}`} className="font-mono hover:text-[#7FE0EA]">
                {CONFERENCE_EMAIL}
              </a>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7FE0EA] hover:text-white"
              >
                Register Now
              </a>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#081833] text-[#7FE0EA] shadow-md transition-all duration-200 hover:bg-[#1D8A99] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CB1BC] ${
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
