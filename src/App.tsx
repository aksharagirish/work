/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutAndInstitutions } from './components/AboutAndInstitutions';
import { CallForPapersSection } from './components/CallForPapersSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { Hero } from './components/Hero';
import { ImportantDatesSection } from './components/ImportantDatesSection';
import { Navbar } from './components/Navbar';
import { PartnersSection } from './components/PartnersSection';
import { PeopleSection } from './components/PeopleSection';
import { RegistrationSection } from './components/RegistrationSection';
import { ResearchVisualsBand } from './components/ResearchVisualsBand';
import { TopicsSection } from './components/TopicsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#17243A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#19C6B5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07152F]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutAndInstitutions />
        <PartnersSection />
        <ResearchVisualsBand />
        <TopicsSection />
        <CallForPapersSection />
        <RegistrationSection />
        <ImportantDatesSection />
        <PeopleSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}
