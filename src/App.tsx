/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FeedbackSection } from './components/FeedbackSection';
import { ContactSection } from './components/ContactSection';
import { WebsiteDetailModal } from './components/WebsiteDetailModal';
import {
  DESIGNER_PROFILE,
  WEBSITE_PROJECTS,
  CLIENT_FEEDBACK,
} from './data/portfolioData';
import { WebsiteProject } from './types/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedWebsite, setSelectedWebsite] = useState<WebsiteProject | null>(null);

  // Sync active navigation link with current scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'feedback', 'contact'];
      const scrollY = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">

      {/* Sticky 3-Zone Top Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col">
        <HeroSection
          profile={DESIGNER_PROFILE}
          websiteCount={WEBSITE_PROJECTS.length}
          onNavigate={handleNavigate}
        />

        <AboutSection
          profile={DESIGNER_PROFILE}
          onNavigate={handleNavigate}
        />

        <ProjectsSection
          websites={WEBSITE_PROJECTS}
          isModalOpen={Boolean(selectedWebsite)}
          onSelectWebsite={(website) => setSelectedWebsite(website)}
        />

        <FeedbackSection
          feedbackList={CLIENT_FEEDBACK}
        />

        <ContactSection
          profile={DESIGNER_PROFILE}
        />
      </main>

      {/* Fullscreen Original-Format Looping Website Preview Modal */}
      <WebsiteDetailModal
        website={selectedWebsite}
        websites={WEBSITE_PROJECTS}
        onClose={() => setSelectedWebsite(null)}
        onSelectWebsite={(website) => setSelectedWebsite(website)}
      />

    </div>
  );
}
