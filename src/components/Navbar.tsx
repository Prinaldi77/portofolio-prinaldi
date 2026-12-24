import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon, FileText, MessageSquare } from 'lucide-react';
import type { Language } from '../types/portfolio';

interface NavbarProps {
  currentLang?: Language;
  onToggleLang?: (lang: Language) => void;
  onOpenGuestbook?: () => void;
  resumeUrl?: string;
  openingPhase?: 'intro' | 'hero' | 'curtain';
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang = 'id',
  onToggleLang,
  onOpenGuestbook,
  resumeUrl = '/resume.pdf',
  openingPhase = 'hero',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');

  // Default to Obsidian Dark mode to match the reference showcase aesthetic
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    }
    return true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Track active section while scrolling for the sliding pill indicator
  useEffect(() => {
    const sectionIds = ['about', 'skills', 'projects', 'organizations', 'contact'];
    const handleScroll = () => {
      if (openingPhase !== 'curtain') {
        setActiveSection('#home');
        return;
      }
      let matched = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 160) {
            matched = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [openingPhase]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const isId = currentLang === 'id';

  const desktopNavLinks = [
    { label: isId ? 'BERANDA' : 'HOME', href: '#home' },
    { label: isId ? 'TENTANG' : 'ABOUT', href: '#about' },
    { label: isId ? 'KEAHLIAN' : 'SKILLS', href: '#skills' },
    { label: isId ? 'KARYA' : 'ARCHIVE', href: '#projects' },
    { label: isId ? 'ORGANISASI' : 'ORG', href: '#organizations' },
    { label: isId ? 'KONTAK' : 'CONTACT', href: '#contact' },
  ];

  const mobileNavLinks = [
    { label: isId ? 'BERANDA' : 'HOME', href: '#home' },
    { label: isId ? 'TENTANG' : 'ABOUT', href: '#about' },
    { label: isId ? 'KEAHLIAN' : 'SKILLS', href: '#skills' },
    { label: isId ? 'KARYA' : 'WORKS', href: '#projects' },
    { label: isId ? 'ORGANISASI' : 'ORGANIZATION', href: '#organizations' },
    { label: isId ? 'BUKU TAMU' : 'GUESTBOOK', href: '#guestbook', isGuestbook: true },
    { label: isId ? 'KONTAK' : 'CONTACT', href: '#contact' },
  ];

  const isHiddenInIntro = openingPhase === 'intro' && !isOpen;
  const isElevated = openingPhase === 'curtain' || isOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isElevated ? 'px-3 sm:px-5 pt-2.5' : 'px-0 pt-0'
      } ${
        isHiddenInIntro
          ? 'opacity-0 -translate-y-4 pointer-events-none'
          : 'opacity-100 translate-y-0 pointer-events-auto'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ${
          isElevated
            ? 'max-w-6xl rounded-2xl bg-paper/88 dark:bg-ink/88 backdrop-blur-xl border border-neutral-200/90 dark:border-white/12 shadow-[0_10px_30px_rgba(20,18,16,0.08)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.48)] px-4 sm:px-5'
            : 'max-w-7xl rounded-none bg-transparent border border-transparent px-4 sm:px-6 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Left: Circular Logo Badge & Identity */}
          <a
            href="#home"
            onClick={() => setActiveSection('#home')}
            className="flex items-center gap-3 group select-none shrink-0 min-h-[44px]"
            aria-label="Muhamad Prinaldi Portfolio Home"
          >
            <div className="w-10 h-10 rounded-full border border-neutral-300/80 dark:border-white/15 bg-white/70 dark:bg-ink-raised/80 backdrop-blur-sm overflow-hidden flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform">
              <img
                src="/assets/logo-badge-black.svg"
                alt="Prinaldi Logo"
                className="w-full h-full object-contain block dark:hidden"
              />
              <img
                src="/assets/logo-badge-white.svg"
                alt="Prinaldi Logo"
                className="w-full h-full object-contain hidden dark:block"
              />
            </div>

            <div className="leading-tight">
              <span className="block font-display font-black text-sm tracking-tight text-black dark:text-white uppercase">
                PRINALDI
              </span>
              <span className="block font-sans text-[9.5px] font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-[0.14em]">
                SOFTWARE ENG.
              </span>
            </div>
          </a>

          {/* Center: Floating Pill Switcher with Fluid Sliding Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center p-1 rounded-full border border-neutral-200 dark:border-white/15 bg-neutral-100/90 dark:bg-ink-raised/90"
          >
            {desktopNavLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  className={`relative px-3.5 py-1.5 rounded-full font-sans text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors select-none ${
                    isActive
                      ? 'text-white dark:text-black'
                      : 'text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-black dark:bg-white -z-0"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Actions & Uppercase Label */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {onOpenGuestbook && (
              <button
                type="button"
                onClick={onOpenGuestbook}
                aria-label="Open Guestbook Drawer"
                className="hidden xl:inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-ink-raised font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-800 dark:text-neutral-200 hover:border-black dark:hover:border-white transition-colors select-none"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{isId ? 'Buku Tamu' : 'Guestbook'}</span>
              </button>
            )}

            {/* Language Switcher ID | ENG */}
            {onToggleLang && (
              <div
                className="inline-flex items-center p-1 rounded-full border border-neutral-300 dark:border-white/15 bg-neutral-100 dark:bg-ink-raised text-xs font-mono font-bold"
                role="group"
                aria-label="Language Selector"
              >
                <button
                  type="button"
                  onClick={() => onToggleLang('id')}
                  className={`px-2.5 py-1 rounded-full transition-colors text-[11px] min-h-[32px] ${
                    currentLang === 'id'
                      ? 'bg-black text-white dark:bg-white dark:text-black font-black'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                  aria-pressed={currentLang === 'id'}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-2.5 py-1 rounded-full transition-colors text-[11px] min-h-[32px] ${
                    currentLang === 'en'
                      ? 'bg-black text-white dark:bg-white dark:text-black font-black'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                  aria-pressed={currentLang === 'en'}
                >
                  ENG
                </button>
              </div>
            )}

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="min-w-[44px] min-h-[44px] rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-ink-raised text-neutral-800 dark:text-neutral-200 flex items-center justify-center hover:border-black dark:hover:border-white transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Resume Pill Button */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full text-xs font-sans font-semibold uppercase tracking-[0.04em] text-white bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors select-none"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>

            {/* Mobile Menu Button with visible label (R-03) */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full border border-neutral-300 dark:border-white/15 text-black dark:text-white bg-white dark:bg-ink-raised font-sans text-xs font-semibold uppercase tracking-[0.04em]"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              <span>{isOpen ? (isId ? 'TUTUP' : 'CLOSE') : 'MENU'}</span>
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-neutral-200 dark:border-white/10 pb-4 pt-3 transition-colors">
            <div className="space-y-1.5">
              {mobileNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setIsOpen(false);
                    if (link.isGuestbook && onOpenGuestbook) {
                      e.preventDefault();
                      onOpenGuestbook();
                    } else {
                      setActiveSection(link.href);
                    }
                  }}
                  className="flex items-center justify-between px-3.5 min-h-[44px] rounded-xl font-sans text-xs font-semibold uppercase tracking-[0.04em] text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-ink-raised transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-neutral-400 dark:text-neutral-500 text-[10px]">·</span>
                </a>
              ))}
              <div className="pt-3 border-t border-neutral-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-black text-white dark:bg-white dark:text-black font-sans text-xs font-semibold uppercase tracking-[0.04em]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{isId ? 'Unduh CV (PDF)' : 'Download CV (PDF)'}</span>
                </a>
                {onOpenGuestbook && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenGuestbook();
                    }}
                    className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border border-neutral-300 dark:border-white/15 font-sans text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{isId ? 'Buku Tamu' : 'Guestbook'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
