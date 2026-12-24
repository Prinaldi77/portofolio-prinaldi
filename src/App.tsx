import React, { useEffect, useRef, useState } from 'react';
import type { Language } from './types/portfolio';
import { localizedPortfolioData } from './data/portfolioData';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import Navbar from './components/Navbar';
import BottomBar from './components/BottomBar';
import MonogramIntroStage from './components/MonogramIntroStage';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import OrganizationsSection from './components/OrganizationsSection';
import Contact from './components/Contact';
import GuestbookDrawer from './components/GuestbookDrawer';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('id');
  const [isGuestbookOpen, setIsGuestbookOpen] = useState(false);
  const [signatureCount, setSignatureCount] = useState(0);
  const [openingPhase, setOpeningPhase] = useState<'intro' | 'hero' | 'curtain'>('intro');
  const curtainRef = useRef<HTMLDivElement>(null);

  const currentData = localizedPortfolioData[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const {
    profile,
    techStack,
    projects,
    organizations,
    labels,
    guestbook,
  } = currentData;

  // Shift the curtain grid so its dots continue the page grid without a seam
  useEffect(() => {
    const alignGrid = () => {
      const curtain = curtainRef.current;
      if (!curtain) return;
      const offset = curtain.getBoundingClientRect().top + window.scrollY;
      const phase = ((offset % 26) + 26) % 26;
      curtain.style.backgroundPosition = `0 ${(26 - phase) % 26}px`;
    };

    alignGrid();
    window.addEventListener('resize', alignGrid);
    void document.fonts?.ready.then(alignGrid);

    return () => window.removeEventListener('resize', alignGrid);
  }, []);

  // Keep the bottom-bar count in sync with the server after the drawer closes
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;

    void supabase
      .from('guestbook_entries')
      .select('*', { count: 'exact', head: true })
      .then(({ count, error }) => {
        if (active && !error && typeof count === 'number') {
          setSignatureCount(count);
        }
      });

    return () => {
      active = false;
    };
  }, [isGuestbookOpen]);

  return (
    <div className="bg-paper dark:bg-ink canvas-grid text-black dark:text-white font-sans antialiased selection:bg-amber-500 selection:text-black transition-colors duration-200">
      {/* 1. Floating Pill Sticky Navbar (hidden during monogram trace, transparent on Hero, floating card on curtain) */}
      <Navbar
        currentLang={lang}
        onToggleLang={(newLang) => setLang(newLang)}
        onOpenGuestbook={() => setIsGuestbookOpen(true)}
        resumeUrl={profile.resumeUrl}
        openingPhase={openingPhase}
      />

      {/* 2. Main Content: Scroll-Driven Monogram Trace -> Hero Hook -> Rising Curtain */}
      <main className="relative">
        {/* BAGIAN [00 -> 01] — Scroll-Driven Signature Monogram Trace into Atmospheric Hero */}
        <MonogramIntroStage
          currentLang={lang}
          onPhaseChange={setOpeningPhase}
        >
          <Hero
            personalInfo={profile}
            currentLang={lang}
            onOpenGuestbook={() => setIsGuestbookOpen(true)}
          />
        </MonogramIntroStage>

        {/* Rising Curtain Card Container (BAGIAN [02] s/d [06]) */}
        <div
          ref={curtainRef}
          className="relative z-10 lg:-mt-[100dvh] bg-paper dark:bg-ink canvas-grid rounded-t-[36px] shadow-[0_-18px_44px_rgba(20,18,16,0.12)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.45)] border-t border-neutral-200 dark:border-white/15 min-h-screen"
        >
          {/* BAGIAN [02] — Portrait Statement & Field Notes */}
          <AboutSection
            personalInfo={profile}
            downloadCvLabel={labels.downloadCvButton}
            hireMeLabel={labels.hireMeButton}
            currentLang={lang}
          />

          {/* BAGIAN [03] — Asymmetric Technical Matrix */}
          <SkillsSection
            techStack={techStack}
            currentLang={lang}
          />

          {/* BAGIAN [04] — Perimeter Showcase Frame & Interactive Project Explorer */}
          <ProjectsSection
            projects={projects}
            currentLang={lang}
          />

          {/* BAGIAN [05] — Pengalaman Organisasi */}
          <OrganizationsSection
            organizations={organizations}
            currentLang={lang}
          />

          {/* BAGIAN [06] — Kontak & Footer */}
          <Contact
            personalInfo={profile}
            currentLang={lang}
          />
        </div>
      </main>

      {/* Persistent Bottom Status Bar */}
      <BottomBar
        location={profile.locationCity}
        signatureCount={signatureCount}
        currentLang={lang}
        openingPhase={openingPhase}
        onOpenGuestbook={() => setIsGuestbookOpen(true)}
      />

      {/* Guestbook Slide-Over Drawer */}
      <GuestbookDrawer
        isOpen={isGuestbookOpen}
        onClose={() => setIsGuestbookOpen(false)}
        guestbookData={guestbook}
        currentLang={lang}
      />
    </div>
  );
};

export default App;
