import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import type { Language } from '../types/portfolio';

interface MonogramIntroStageProps {
  currentLang?: Language;
  children: React.ReactNode;
  onPhaseChange?: (phase: 'intro' | 'hero' | 'curtain') => void;
}

export const MonogramIntroStage: React.FC<MonogramIntroStageProps> = ({
  currentLang = 'id',
  children,
  onPhaseChange,
}) => {
  const isId = currentLang === 'id';
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [tracePercent, setTracePercent] = useState(0);
  const [introInteractive, setIntroInteractive] = useState(true);
  const lastPhaseRef = useRef<'intro' | 'hero' | 'curtain' | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Silky unhurried spring smoothing so scroll feels buttery and cinematic
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 88,
    damping: 24,
    mass: 0.45,
  });

  // Phase 1 (0.00 -> 0.25): Real P-logo geometric paths trace themselves smoothly
  const stemLength = useTransform(smoothProgress, [0, 0.22], [0.22, 1]);
  const bowlLength = useTransform(smoothProgress, [0.04, 0.26], [0.14, 1]);
  const cursorLength = useTransform(smoothProgress, [0.12, 0.29], [0, 1]);

  // Phase 2 (0.22 -> 0.37): Solid geometric fill + Warm Amber ignition on cursor block
  const bodyFillOpacity = useTransform(smoothProgress, [0.21, 0.34], [0, 1]);
  const cursorFillOpacity = useTransform(smoothProgress, [0.26, 0.38], [0, 1]);
  const amberBloomOpacity = useTransform(smoothProgress, [0.24, 0.4, 0.54], [0.06, 0.95, 0]);
  const amberBloomScale = useTransform(smoothProgress, [0.24, 0.54], [0.75, 1.55]);

  // Corner bracket architectural frame subtly tightens then expands wide as portal opens
  const bracketScale = useTransform(smoothProgress, [0, 0.36, 0.54], [0.96, 1.0, 2.35]);
  const bracketOpacity = useTransform(smoothProgress, [0, 0.38, 0.51], [0.9, 1, 0]);

  // Top coordinate strip fades cleanly before Navbar appears at 0.48 (zero overlap)
  const topStripOpacity = useTransform(smoothProgress, [0, 0.3, 0.4], [1, 1, 0]);

  // Caption transitions smoothly during hold before zooming away
  const captionOpacity = useTransform(smoothProgress, [0, 0.35, 0.45], [1, 1, 0]);
  const captionY = useTransform(smoothProgress, [0.35, 0.47], [0, 22]);

  // Phase 3 (0.37 -> 0.54): Monogram portal zooms gracefully toward camera & dissolves
  const monogramScale = useTransform(smoothProgress, [0.36, 0.55], [1, 3.35]);
  const monogramOpacity = useTransform(smoothProgress, [0.39, 0.52], [1, 0]);
  const overlayBgOpacity = useTransform(smoothProgress, [0.38, 0.53], [1, 0]);

  // Underlying Hero stays at opacity 1 so WebGL canvas stays cleanly composited while gently scaling in
  const heroScale = useTransform(smoothProgress, [0.37, 0.55], [0.965, 1]);

  // Scroll progress bar width inside the intro caption
  const barScaleX = useTransform(smoothProgress, [0, 0.38], [0.08, 1]);

  useEffect(() => {
    if (prefersReducedMotion) {
      onPhaseChange?.('hero');
    }
  }, [prefersReducedMotion, onPhaseChange]);

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const pct = Math.min(100, Math.max(0, Math.round((v / 0.38) * 100)));
    setTracePercent((prev) => (prev === pct ? prev : pct));

    const isStillIntro = v < 0.48;
    setIntroInteractive((prev) => (prev === isStillIntro ? prev : isStillIntro));
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const nextPhase: 'intro' | 'hero' | 'curtain' =
      v < 0.48 ? 'intro' : v < 0.63 ? 'hero' : 'curtain';
    if (nextPhase !== lastPhaseRef.current) {
      lastPhaseRef.current = nextPhase;
      onPhaseChange?.(nextPhase);
    }
  });

  const handleSkipToHero = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const isDesktop = window.innerWidth >= 1024;
    const totalScrollable = stage.offsetHeight - window.innerHeight;
    const targetOffset = isDesktop
      ? stage.offsetTop + totalScrollable * 0.56
      : stage.offsetTop + totalScrollable * 0.62;
    window.scrollTo({ top: Math.max(0, targetOffset), behavior: 'smooth' });
  };

  if (prefersReducedMotion) {
    return (
      <div id="home" className="relative">
        {children}
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="relative h-[235vh] lg:h-[365vh] z-0"
      aria-label={isId ? 'Pembukaan Monogram Interaktif' : 'Interactive Monogram Opening'}
    >
      {/* Anchor target for Navbar "BERANDA" / Logo so it lands cleanly on the settled Hero */}
      <div
        id="home"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[55%] lg:top-[41%] h-px w-px"
      />

      {/* Sticky 100dvh Cinema Viewport */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-paper dark:bg-ink">
        {/* Back Layer: The REAL Hero emerging seamlessly through the Monogram hook */}
        <motion.div
          style={{ scale: heroScale }}
          className="h-full w-full will-change-transform"
        >
          {children}
        </motion.div>

        {/* Front Layer: Scroll-Driven Signature Monogram Trace Overlay */}
        <motion.div
          style={{ opacity: overlayBgOpacity }}
          aria-hidden={!introInteractive}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-paper dark:bg-ink canvas-grid text-[#141210] dark:text-[#F4F1EA] select-none transition-colors ${
            introInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Ambient Warm Amber Glow that blooms as the cursor ignites */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: amberBloomOpacity, scale: amberBloomScale }}
            className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full bg-amber-600/20 dark:bg-amber-500/20 blur-[110px]"
          />

          {/* Top Editorial Coordinate Strip */}
          <motion.div
            style={{ opacity: topStripOpacity }}
            className="absolute top-6 sm:top-8 inset-x-6 sm:inset-x-10 flex items-center justify-between text-[11px] font-mono text-neutral-600 dark:text-neutral-400"
          >
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-2.5 w-0.5 rounded-full bg-amber-600 dark:bg-amber-500" />
              <span className="font-sans font-semibold uppercase tracking-[0.14em] text-[#141210] dark:text-bone">
                PRINALDI · ARCHIVE
              </span>
            </span>
            <span className="tabular-nums">
              {String(tracePercent).padStart(2, '0')}%
            </span>
          </motion.div>

          {/* Center Architectural Frame + Real P-Logo SVG Trace */}
          <motion.div
            style={{ scale: monogramScale, opacity: monogramOpacity }}
            className="relative flex flex-col items-center justify-center will-change-transform"
          >
            {/* Expanding Corner-Bracket Architectural Frame */}
            <motion.div
              style={{ scale: bracketScale, opacity: bracketOpacity }}
              className="relative p-7 sm:p-9 rounded-3xl border border-neutral-900/10 dark:border-white/10 bg-white/65 dark:bg-ink-panel/80 backdrop-blur-sm shadow-[0_18px_50px_rgba(20,18,16,0.08)] dark:shadow-[0_22px_60px_rgba(0,0,0,0.55)]"
            >
              {/* 4 Signature Amber Corner Brackets */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -left-1.5 h-4 w-4 border-l-2 border-t-2 border-amber-600 dark:border-amber-500"
              />
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 h-4 w-4 border-r-2 border-t-2 border-amber-600 dark:border-amber-500"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -left-1.5 h-4 w-4 border-l-2 border-b-2 border-amber-600 dark:border-amber-500"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 h-4 w-4 border-r-2 border-b-2 border-amber-600 dark:border-amber-500"
              />

              {/* Exact 3-Path Geometry from public/assets/logo-badge-white.svg */}
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 sm:w-32 sm:h-32 overflow-visible"
                role="img"
                aria-label="Monogram Muhamad Prinaldi"
              >
                {/* Faint blueprint guide rails underneath */}
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.14"
                  strokeLinejoin="round"
                >
                  <path d="M20 10H44V110L20 86Z" />
                  <path d="M50 10H86L104 28V56L86 74H50V52H74L80 46V38L74 32H50Z" />
                  <path d="M50 80H90L78 110H50Z" />
                </g>

                {/* Solid fill layers fading in cleanly as trace finishes */}
                <motion.path
                  d="M20 10H44V110L20 86Z"
                  fill="currentColor"
                  style={{ opacity: bodyFillOpacity }}
                />
                <motion.path
                  fillRule="evenodd"
                  d="M50 10H86L104 28V56L86 74H50V52H74L80 46V38L74 32H50Z"
                  fill="currentColor"
                  style={{ opacity: bodyFillOpacity }}
                />
                <motion.path
                  d="M50 80H90L78 110H50Z"
                  className="fill-amber-600 dark:fill-amber-500"
                  style={{ opacity: cursorFillOpacity }}
                />

                {/* Precision Scroll-Driven Stroke Traces */}
                <motion.path
                  d="M20 10H44V110L20 86Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: stemLength }}
                />
                <motion.path
                  d="M50 10H86L104 28V56L86 74H50V52H74L80 46V38L74 32H50Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: bowlLength }}
                />
                <motion.path
                  d="M50 80H90L78 110H50Z"
                  fill="none"
                  className="stroke-amber-600 dark:stroke-amber-500"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: cursorLength }}
                />
              </svg>
            </motion.div>

            {/* Minimal Editorial Identity + Hairline Progress Bar */}
            <motion.div
              style={{ opacity: captionOpacity, y: captionY }}
              className="mt-7 flex flex-col items-center text-center"
            >
              <p className="font-display font-bold text-sm sm:text-base tracking-[0.26em] uppercase text-[#141210] dark:text-[#F4F1EA]">
                MUHAMAD PRINALDI
              </p>
              <p className="mt-1.5 font-serif italic text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
                {isId ? 'Merancang sistem nyata · Siap produksi.' : 'Engineering real systems · Built to ship.'}
              </p>

              {/* Hairline Amber Scroll Progress Track */}
              <div className="mt-4 h-[2px] w-44 rounded-full bg-neutral-900/12 dark:bg-white/12 overflow-hidden">
                <motion.div
                  style={{ scaleX: barScaleX }}
                  className="h-full w-full origin-left bg-amber-600 dark:bg-amber-500"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Scroll Cue & Direct Skip Action */}
          <motion.div
            style={{ opacity: captionOpacity }}
            className="absolute bottom-7 sm:bottom-9 inset-x-6 sm:inset-x-10 flex items-center justify-between gap-4 text-xs"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
              <ArrowDown className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500 animate-bounce" />
              <span>
                {isId ? 'Gulir perlahan untuk masuk' : 'Scroll smoothly to enter'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSkipToHero}
              className="inline-flex items-center gap-1.5 px-4 min-h-[38px] rounded-full border border-neutral-300 dark:border-white/15 bg-white/80 dark:bg-ink-raised/85 backdrop-blur-sm font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141210] dark:text-[#F4F1EA] hover:border-amber-600 dark:hover:border-amber-500 transition-colors cursor-pointer"
            >
              <span>{isId ? 'Masuk Langsung' : 'Enter Direct'}</span>
              <ArrowDown className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default MonogramIntroStage;
