import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { REGISTRATION_URL } from '../data/conferenceData';

const PRIMARY_NAV = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Topics', href: '#topics', id: 'topics' },
  { label: 'Call for Papers', href: '#call-for-papers', id: 'call-for-papers' },
  { label: 'Fees', href: '#registration', id: 'registration' },
  { label: 'Speakers', href: '#speakers', id: 'speakers' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Conference', href: '#about' },
  { label: 'Organizing Institutions', href: '#institutions' },
  { label: 'Topics Covered', href: '#topics' },
  { label: 'Call for Papers', href: '#call-for-papers' },
  { label: 'Submission Guidelines', href: '#guidelines' },
  { label: 'Registration Fees', href: '#registration' },
  { label: 'Day 3 Industry Pass', href: '#day-3-pass' },
  { label: 'Important Dates', href: '#dates' },
  { label: 'Organizing Committee', href: '#committee' },
  { label: 'Invited Speakers', href: '#speakers' },
  { label: 'Advisory Committee', href: '#advisory' },
  { label: 'Contact Information', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PRIMARY_NAV.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-white/12 bg-[#081833]/98 shadow-sm backdrop-blur-md'
          : 'border-b border-white/8 bg-[#081833]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2CB1BC]"
        >
          IWCMPQC 2027
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2CB1BC] ${
                  isActive ? 'text-[#7FE0EA]' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-[#2CB1BC] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#1D8A99] px-4 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2CB1BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FE0EA]"
          >
            Register Now
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:bg-white/10 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CB1BC]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer with links to all 13 sections */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/12 bg-[#081833] px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="grid grid-cols-1 divide-y divide-white/10">
            {MOBILE_ALL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-slate-100 transition-colors hover:text-[#7FE0EA]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex w-full items-center justify-center rounded-sm bg-[#1D8A99] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2CB1BC]"
          >
            Register Now
          </a>
        </nav>
      )}
    </header>
  );
}
