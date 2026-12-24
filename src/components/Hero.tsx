import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Mail, MessageSquare } from 'lucide-react';
import type { Language, Profile } from '../types/portfolio';
import HeroAtmosphere from './HeroAtmosphere';

interface HeroProps {
  personalInfo?: Profile;
  profile?: Profile;
  currentLang?: Language;
  onOpenGuestbook?: () => void;
}

const ROTATING_PHRASES: Record<Language, readonly string[]> = {
  id: [
    'Web full-stack.',
    'Mobile offline-first.',
    'Live scoreboard.',
    'IoT & embedded.',
  ],
  en: [
    'Full-stack web.',
    'Offline-first mobile.',
    'Live scoring apps.',
    'IoT & embedded.',
  ],
};

const MARQUEE_ITEMS: readonly { index: string; label: string; detail: string }[] = [
  { index: '01', label: 'Next.js', detail: 'App Router' },
  { index: '02', label: 'Laravel 13', detail: 'Inertia & React' },
  { index: '03', label: 'Supabase', detail: 'Postgres RBAC' },
  { index: '04', label: 'Flutter', detail: 'SQLite Drift' },
  { index: '05', label: 'KIRANI AGP', detail: 'Live Scoreboard' },
  { index: '06', label: 'SIMINV', detail: 'QR Inventory' },
  { index: '07', label: 'Pramuka QR', detail: 'HMAC-SHA256' },
  { index: '08', label: 'Photobooth', detail: 'iPad & Gesture' },
  { index: '09', label: 'DompetKu', detail: 'Offline Ledger' },
];

const GithubMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const InstagramMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({
  personalInfo,
  profile,
  currentLang = 'id',
  onOpenGuestbook,
}) => {
  const data = profile || personalInfo;
  const isId = currentLang === 'id';
  const prefersReducedMotion = useReducedMotion();

  const phrases = ROTATING_PHRASES[currentLang];
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [phrases.length, prefersReducedMotion]);

  const activePhrase = phrases[phraseIndex % phrases.length];
  const location = data?.locationCity || 'BANDUNG, ID';
  const resumeUrl = data?.resumeUrl || '/resume.pdf';
  const email = data?.email || 'muhamadprinaldi123@gmail.com';
  const githubUrl = data?.socials?.github || 'https://github.com/Prinaldi77';
  const instagramUrl = data?.socials?.instagram || 'https://www.instagram.com/prnldiiii/';

  return (
    <section
      id="hero-stage"
      aria-label="Hero Section"
      className="relative h-full min-h-[100dvh] w-full z-0 overflow-hidden bg-paper dark:bg-ink flex flex-col justify-between text-[#141210] dark:text-[#F4F1EA] transition-colors"
    >
      {/* Full-bleed warm atmospheric WebGL fog + tactile film grain */}
      <HeroAtmosphere />

      {/* Centered Editorial Hook Stage */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-[76px] pb-3 sm:pb-4 flex-1 flex flex-col items-center justify-center text-center">
        {/* 1. High-Contrast Signature Plate (Warm Obsidian, architectural amber tick) */}
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="hero-signature-plate group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-4 sm:mb-5 select-none transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            className="h-3 w-0.5 shrink-0 rounded-full bg-amber-500"
          />
          <span className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[#F4F1EA]">
            MUHAMAD PRINALDI
          </span>
          <span aria-hidden="true" className="text-neutral-500">·</span>
          <span className="font-sans text-[11px] sm:text-xs font-medium text-bone">
            {isId ? 'Informatika UNIKU' : 'Informatics UNIKU'}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-neutral-500">·</span>
          <span className="hidden sm:inline font-mono text-[11px] font-semibold text-amber-400">
            {isId ? '05 Sistem' : '05 Systems'}
          </span>
        </motion.a>

        {/* 2. 3-Line Kinetic Editorial Headline (Space Grotesk + Instrument Serif Italic) */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-[clamp(2.1rem,min(5.4vw,8.3vh),4.55rem)] leading-[1.02] tracking-[-0.045em] text-[#141210] dark:text-[#F4F1EA] max-w-4xl"
        >
          <span className="block">
            {isId ? 'Merancang sistem nyata.' : 'Engineering real systems.'}
          </span>

          {/* Rotating Kinetic Middle Line */}
          <span
            className="relative flex items-center justify-center overflow-hidden min-h-[1.12em] my-0.5"
            aria-live="polite"
            aria-atomic="true"
          >
            {prefersReducedMotion ? (
              <span>{activePhrase}</span>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`${currentLang}-${phraseIndex}`}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="inline-flex flex-wrap justify-center"
                >
                  {activePhrase.split('').map((char, idx) => (
                    <motion.span
                      key={`${idx}-${char}`}
                      variants={{
                        hidden: { opacity: 0, y: '0.42em', filter: 'blur(4px)' },
                        visible: {
                          opacity: 1,
                          y: '0em',
                          filter: 'blur(0px)',
                          transition: {
                            duration: 0.36,
                            delay: idx * 0.015,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: '-0.35em',
                          filter: 'blur(3px)',
                          transition: {
                            duration: 0.2,
                            delay: idx * 0.006,
                            ease: [0.4, 0, 1, 1],
                          },
                        },
                      }}
                      className="inline-block whitespace-pre"
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.span>
              </AnimatePresence>
            )}
          </span>

          {/* Accent Editorial Line in Instrument Serif Italic */}
          <span className="block font-serif italic font-normal text-[1.08em] leading-[1.05] tracking-[-0.02em] text-amber-600 dark:text-amber-500">
            {isId ? 'Dibangun siap produksi.' : 'Built for real production.'}
          </span>
        </motion.h1>

        {/* 3. Grounded, Specific Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-5 max-w-xl mx-auto text-sm sm:text-[15.5px] lg:text-base leading-[1.58] text-neutral-700 dark:text-neutral-300 font-normal"
        >
          {isId
            ? 'Dari KIRANI AGP, inventaris SIMINV Laravel 13, presensi QR rotasi HMAC-SHA256, photobooth iPad gestur 5 jari, hingga DompetKu offline-first — dibangun modular untuk produksi nyata.'
            : 'From KIRANI AGP, Laravel 13 SIMINV inventory, 60s rotating HMAC-SHA256 QR attendance, and gesture-triggered iPad photobooths to offline-first DompetKu — engineered for real production.'}
        </motion.p>

        {/* 4. Primary & Secondary CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            id="hero-cta-projects"
            href="#projects"
            className="hero-cta-primary group inline-flex items-center gap-2.5 px-6 min-h-[44px] rounded-xl font-sans text-sm font-bold text-[#F4F1EA] select-none transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>{isId ? 'Jelajahi Karya' : 'Explore Works'}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <a
            id="hero-cta-resume"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 min-h-[44px] rounded-xl bg-white/85 dark:bg-ink-raised/90 backdrop-blur-sm border border-neutral-300/90 dark:border-white/15 font-sans text-sm font-semibold text-[#141210] dark:text-[#F4F1EA] shadow-sm hover:border-neutral-900 dark:hover:border-white/40 hover:-translate-y-0.5 transition-all duration-200 select-none"
          >
            <FileText className="w-4 h-4 text-amber-600 dark:text-amber-500" />
            <span>{isId ? 'Unduh Resume' : 'Download CV'}</span>
          </a>
        </motion.div>

        {/* 5. Trust / Proof Micro-copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-3 text-xs text-neutral-600 dark:text-neutral-400 font-medium"
        >
          <span>{isId ? 'IPK ' : 'GPA '}</span>
          <span className="font-mono font-semibold text-[#141210] dark:text-bone">
            3.84 / 4.00
          </span>
          <span aria-hidden="true" className="mx-2 text-neutral-400 dark:text-neutral-600">·</span>
          <span>Solo Full-Stack</span>
          <span aria-hidden="true" className="mx-2 text-neutral-400 dark:text-neutral-600">·</span>
          <span>{location}</span>
        </motion.p>

        {/* 6. Curated Quick-Action Row (Real channels only) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-5 flex items-center justify-center gap-2.5"
        >
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Prinaldi77"
            title="GitHub"
            className="w-10 h-10 rounded-xl border border-neutral-300/80 dark:border-white/15 bg-white/80 dark:bg-ink-raised/85 backdrop-blur-sm text-neutral-700 dark:text-neutral-300 hover:border-amber-600 dark:hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200"
          >
            <GithubMark className="w-[18px] h-[18px]" />
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @prnldiiii"
            title="Instagram"
            className="w-10 h-10 rounded-xl border border-neutral-300/80 dark:border-white/15 bg-white/80 dark:bg-ink-raised/85 backdrop-blur-sm text-neutral-700 dark:text-neutral-300 hover:border-amber-600 dark:hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200"
          >
            <InstagramMark className="w-[18px] h-[18px]" />
          </a>

          <a
            href={`mailto:${email}`}
            aria-label={isId ? 'Kirim Email' : 'Send Email'}
            title={email}
            className="w-10 h-10 rounded-xl border border-neutral-300/80 dark:border-white/15 bg-white/80 dark:bg-ink-raised/85 backdrop-blur-sm text-neutral-700 dark:text-neutral-300 hover:border-amber-600 dark:hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200"
          >
            <Mail className="w-[18px] h-[18px]" />
          </a>

          {onOpenGuestbook && (
            <button
              type="button"
              onClick={onOpenGuestbook}
              aria-label={isId ? 'Buka Buku Tamu' : 'Open Guestbook'}
              title={isId ? 'Buku Tamu' : 'Guestbook'}
              className="w-10 h-10 rounded-xl border border-neutral-300/80 dark:border-white/15 bg-white/80 dark:bg-ink-raised/85 backdrop-blur-sm text-neutral-700 dark:text-neutral-300 hover:border-amber-600 dark:hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200"
            >
              <MessageSquare className="w-[17px] h-[17px]" />
            </button>
          )}
        </motion.div>
      </div>

      {/* 7. Bottom-of-Fold Editorial Proof & Stack Marquee + 01 Corner Bracket */}
      <div className="relative z-10 w-full border-t border-neutral-900/10 dark:border-white/10 bg-paper/45 dark:bg-ink/40 backdrop-blur-[3px] shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-4">
          {/* Section 01 Index (Matches Warm Ink Figma Corner Brackets) */}
          <span
            aria-label="Section 01"
            className="relative shrink-0 px-2.5 py-1 font-mono text-[10px] font-bold text-[#141210] dark:text-[#F4F1EA] before:absolute before:left-0 before:top-0 before:h-2.5 before:w-2.5 before:border-l-2 before:border-t-2 before:border-amber-600 dark:before:border-amber-500 after:absolute after:bottom-0 after:right-0 after:h-2.5 after:w-2.5 after:border-b-2 after:border-r-2 after:border-amber-600 dark:after:border-amber-500"
          >
            01
          </span>

          {/* Edge-faded Marquee Track */}
          <div
            className="hero-marquee-mask relative flex-1 overflow-hidden select-none"
            aria-label={isId ? 'Stack dan artefak produksi' : 'Engineering stack and shipped artifacts'}
          >
            <div className="hero-marquee-track flex items-center gap-8 w-max">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-8 shrink-0"
                >
                  {MARQUEE_ITEMS.map((item) => (
                    <div
                      key={`${dup}-${item.index}`}
                      className="inline-flex items-center gap-2.5 text-xs whitespace-nowrap"
                    >
                      <span className="font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-500">
                        {item.index}
                      </span>
                      <span className="font-display font-bold tracking-tight text-[#141210] dark:text-[#F4F1EA]">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-px bg-neutral-400/70 dark:bg-white/20"
                      />
                      <span className="font-sans text-[11px] font-medium text-neutral-600 dark:text-neutral-400">
                        {item.detail}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Scroll Anchor */}
          <a
            href="#about"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 hover:text-[#141210] dark:hover:text-[#F4F1EA] transition-colors shrink-0 min-h-[36px] px-1"
          >
            <span>({isId ? 'Gulir' : 'Scroll'})</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
