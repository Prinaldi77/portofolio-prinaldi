import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Language } from '../types/portfolio';

export interface DockToolItem {
  id: string;
  label: string;
  matchSkillName: string;
  domainId: '01' | '02' | '03' | '04' | '05';
  domainLabel: { id: string; en: string };
  context: { id: string; en: string };
  tileBg: string;
  renderIcon: () => React.ReactNode;
}

interface TechToolDockProps {
  currentLang?: Language;
  focusedDomain: string;
  selectedToolId: string | null;
  onSelectTool: (tool: DockToolItem | null) => void;
}

const TILT = [-7, 5, -4, 8, -6, 4, -8, 6, -3, 7, -5, 6] as const;
const REACH = 1.2;
const LIFT = 0.19;
const OVERLAP = 0.12;
const MAGNIFICATION = 0.28;
const DEFAULT_SIZE = 56;
const ROOM = Math.max(0, OVERLAP + MAGNIFICATION / 2);

const DOCK_TOOLS: readonly DockToolItem[] = [
  {
    id: 'nextjs',
    label: 'Next.js',
    matchSkillName: 'Next.js',
    domainId: '03',
    domainLabel: { id: '03 · Backend & DB', en: '03 · Backend & DB' },
    context: {
      id: 'Digunakan di AGP Live Scoreboard & Photobooth Karta (App Router, SSR, Vercel).',
      en: 'Used in AGP Live Scoreboard & Photobooth Karta (App Router, SSR, Vercel).',
    },
    tileBg: 'bg-[#12100E]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[54%] h-[54%] text-[#F4F1EA]">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 7.72 16.34L9.28 7.52v8.98H7.6V5.5h1.9l9.78 12.14A10 10 0 0 0 12 2Zm3.1 4.5h1.68v7.6l-1.68-2.1V6.5Z"
        />
      </svg>
    ),
  },
  {
    id: 'react',
    label: 'React',
    matchSkillName: 'React',
    domainId: '01',
    domainLabel: { id: '01 · Frontend', en: '01 · Frontend' },
    context: {
      id: 'Fondasi antarmuka komponen modular, state management, dan interaksi portofolio ini.',
      en: 'Core modular UI architecture, state management, and interactions in this portfolio.',
    },
    tileBg: 'bg-[#111C22]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#61DAFB" strokeWidth="1.5" className="w-[60%] h-[60%]">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.9" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    matchSkillName: 'TypeScript',
    domainId: '01',
    domainLabel: { id: '01 · Frontend', en: '01 · Frontend' },
    context: {
      id: 'Kontrak tipe ketat untuk data aplikasi, API, dan pemeliharaan kode jangka panjang.',
      en: 'Strict type contracts across UI components, API payloads, and maintainable codebases.',
    },
    tileBg: 'bg-[#2563A8]',
    renderIcon: () => (
      <span className="font-display font-black text-[17px] tracking-tight text-white leading-none select-none">
        TS
      </span>
    ),
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    matchSkillName: 'Tailwind CSS',
    domainId: '01',
    domainLabel: { id: '01 · Frontend', en: '01 · Frontend' },
    context: {
      id: 'Token sistem desain Warm Ink, layout responsif mobile-first, dan dual theme Dark/Light.',
      en: 'Warm Ink design tokens, mobile-first responsive grids, and dual Dark/Light theming.',
    },
    tileBg: 'bg-[#0F2331]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="#38BDF8" className="w-[60%] h-[60%]">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z" />
      </svg>
    ),
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    matchSkillName: 'Node.js',
    domainId: '03',
    domainLabel: { id: '03 · Backend & DB', en: '03 · Backend & DB' },
    context: {
      id: 'Backend API untuk rekapitulasi penilaian AGP dan portal murni Node.js SMPN 2 Katapang.',
      en: 'Backend REST services for AGP competition scoring and pure Node.js SMPN 2 Katapang portal.',
    },
    tileBg: 'bg-[#142619]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="#539E43" className="w-[58%] h-[58%]">
        <path d="M12 2 3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm6.4 13.5L12 19.2l-6.4-3.7V8.1L12 4.4l6.4 3.7v7.4z" />
        <path d="M12 7.2 8 9.5v4.6l4 2.3 4-2.3V9.5L12 7.2z" fill="#83CD29" opacity="0.85" />
      </svg>
    ),
  },
  {
    id: 'supabase',
    label: 'Supabase',
    matchSkillName: 'Supabase',
    domainId: '03',
    domainLabel: { id: '03 · Backend & DB', en: '03 · Backend & DB' },
    context: {
      id: 'Basis data Postgres real-time & autentikasi untuk live scoreboard AGP dan Buku Tamu.',
      en: 'Real-time Postgres database and auth powering the AGP live scoreboard and Guestbook.',
    },
    tileBg: 'bg-[#121D18]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="#3ECF8E" className="w-[54%] h-[54%]">
        <path d="M13.6 2 3.4 14.2h7.4L9.6 22 20.6 9.8h-7.4L13.6 2z" />
      </svg>
    ),
  },
  {
    id: 'dart',
    label: 'Flutter & Dart',
    matchSkillName: 'Dart',
    domainId: '02',
    domainLabel: { id: '02 · Mobile', en: '02 · Mobile' },
    context: {
      id: 'Digunakan membangun DompetKu: aplikasi keuangan Android offline-first dengan SQLite Drift.',
      en: 'Built DompetKu: offline-first Android personal finance ledger with Drift SQLite & Riverpod.',
    },
    tileBg: 'bg-[#0D2338]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[56%] h-[56%]">
        <path d="M4.5 3.5 2.5 8.6 10.2 20.5l8.1-8.1L4.5 3.5Z" fill="#0175C2" />
        <path d="M18.3 12.4 14.2 3.5H4.5l13.8 8.9Z" fill="#13B9FD" />
        <path d="m10.2 20.5 11.3-4-3.2-4.1-8.1 8.1Z" fill="#29B6F6" />
      </svg>
    ),
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    matchSkillName: 'Kotlin',
    domainId: '02',
    domainLabel: { id: '02 · Mobile', en: '02 · Mobile' },
    context: {
      id: 'Pengembangan aplikasi Android native dan integrasi ekosistem Android Studio.',
      en: 'Native Android application development and tooling in Android Studio.',
    },
    tileBg: 'bg-[#211629]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[50%] h-[50%]">
        <path d="M21 21H3V3h18l-9 9 9 9Z" fill="#E4485D" />
        <path d="M3 21 12 12 3 3v18Z" fill="#7F52FF" />
      </svg>
    ),
  },
  {
    id: 'mysql',
    label: 'MySQL',
    matchSkillName: 'MySQL',
    domainId: '03',
    domainLabel: { id: '03 · Backend & DB', en: '03 · Backend & DB' },
    context: {
      id: 'Perancangan relasi tabel, normalisasi, dan query terstruktur untuk sistem informasi web.',
      en: 'Relational schema design, normalization, and structured queries for institutional web apps.',
    },
    tileBg: 'bg-[#0F242E]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#38BDF8" strokeWidth="1.8" className="w-[54%] h-[54%]">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" />
        <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
        <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
      </svg>
    ),
  },
  {
    id: 'esp32',
    label: 'ESP32 & IoT',
    matchSkillName: 'ESP32',
    domainId: '04',
    domainLabel: { id: '04 · IoT & Embedded', en: '04 · IoT & Embedded' },
    context: {
      id: 'Pemrograman mikrokontroler C++ menggunakan PlatformIO untuk perangkat keras & sensor.',
      en: 'C++ microcontroller firmware with PlatformIO for sensor telemetry and hardware rigs.',
    },
    tileBg: 'bg-[#2B1612]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#FF7A45" strokeWidth="1.9" strokeLinecap="round" className="w-[58%] h-[58%]">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#FF7A45" />
        <path d="M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5" />
      </svg>
    ),
  },
  {
    id: 'git',
    label: 'Git',
    matchSkillName: 'Git',
    domainId: '05',
    domainLabel: { id: '05 · Tools & Dev', en: '05 · Tools & Dev' },
    context: {
      id: 'Alur branching rapi, dokumentasi commit, dan kolaborasi rilis di GitHub.',
      en: 'Clean branching workflows, commit hygiene, and automated GitHub release pipelines.',
    },
    tileBg: 'bg-[#291710]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="#F05032" className="w-[54%] h-[54%]">
        <path d="M21.7 10.9 13.1 2.3c-.6-.6-1.5-.6-2.1 0L8.7 4.6l2.9 2.9c.6-.2 1.4-.1 1.9.4.5.5.7 1.3.5 1.9l2.8 2.8c.6-.2 1.4-.1 1.9.4.8.8.8 2.1 0 2.9s-2.1.8-2.9 0c-.6-.6-.7-1.4-.4-2.1L12.7 10v4.7c.3.2.6.5.7.9.6.8.4 2.1-.4 2.7-.8.6-2.1.4-2.7-.4-.6-.8-.4-2.1.4-2.7.3-.2.7-.3 1-.3V9.7c-.4 0-.8-.2-1.1-.5-.6-.6-.7-1.4-.4-2.1L7.3 4.2 2.3 9.2c-.6.6-.6 1.5 0 2.1l8.6 8.6c.6.6 1.5.6 2.1 0l8.7-8.7c.6-.5.6-1.5 0-2.1z" />
      </svg>
    ),
  },
  {
    id: 'vscode',
    label: 'VS Code',
    matchSkillName: 'VS Code',
    domainId: '05',
    domainLabel: { id: '05 · Tools & Dev', en: '05 · Tools & Dev' },
    context: {
      id: 'Editor utama untuk rekayasa full-stack, debugging, dan integrasi ekstensi harian.',
      en: 'Daily engineering environment for full-stack development, linting, and debugging.',
    },
    tileBg: 'bg-[#102338]',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="#2EA0F5" className="w-[54%] h-[54%]">
        <path d="M17.4 2.2 7 10.2 3 7.2 1.2 8.2v7.6L3 16.8l4-3 10.4 8 4.6-2.2V4.4l-4.6-2.2Zm.4 14.5-6.6-4.7 6.6-4.7v9.4Z" />
      </svg>
    ),
  },
];

export const TechToolDock: React.FC<TechToolDockProps> = ({
  currentLang = 'id',
  focusedDomain,
  selectedToolId,
  onSelectTool,
}) => {
  const isId = currentLang === 'id';
  const railRef = useRef<HTMLUListElement>(null);
  const innerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const centersRef = useRef<number[]>([]);
  const tileWidthRef = useRef<number>(DEFAULT_SIZE);
  const pointerXRef = useRef<number>(Number.POSITIVE_INFINITY);
  const activeIndexRef = useRef<number | null>(null);
  const tooltipXRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  const springsRef = useRef(
    DOCK_TOOLS.map(() => ({
      currentNear: 0,
      targetNear: 0,
      currentPush: 0,
      targetPush: 0,
    }))
  );

  const [hoveredTool, setHoveredTool] = useState<DockToolItem | null>(null);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const selectedTool = DOCK_TOOLS.find((t) => t.id === selectedToolId) || null;

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const lis = Array.from(rail.children) as HTMLElement[];
    if (!lis.length) return;
    tileWidthRef.current = lis[0].offsetWidth || DEFAULT_SIZE;
    centersRef.current = lis.map((li) => li.offsetLeft + li.offsetWidth / 2);
  }, []);

  const swellAt = (k: number, x: number): number => {
    const center = centersRef.current[k];
    const tileW = tileWidthRef.current;
    if (!Number.isFinite(x) || center === undefined || !tileW) return 0;
    return Math.max(0, 1 - Math.abs(x - center) / tileW / REACH) ** 2;
  };

  const applyFrame = useCallback(function step() {
    rafRef.current = 0;
    const kNear = reducedMotionRef.current ? 1 : 0.22;
    const kPush = reducedMotionRef.current ? 1 : 0.22;
    const tileW = tileWidthRef.current;
    const px = pointerXRef.current;
    const centers = centersRef.current;
    let stillMoving = false;

    DOCK_TOOLS.forEach((_, index) => {
      const state = springsRef.current[index];
      const sw = swellAt(index, px);
      state.targetNear = sw;

      let shift = 0;
      for (let k = 0; k < centers.length; k++) {
        if (k !== index) {
          shift += swellAt(k, px) * (k < index ? 1 : -1);
        }
      }
      state.targetPush = shift * tileW * ROOM;

      state.currentNear += (state.targetNear - state.currentNear) * kNear;
      state.currentPush += (state.targetPush - state.currentPush) * kPush;

      if (
        Math.abs(state.targetNear - state.currentNear) > 0.0008 ||
        Math.abs(state.targetPush - state.currentPush) > 0.05
      ) {
        stillMoving = true;
      } else {
        state.currentNear = state.targetNear;
        state.currentPush = state.targetPush;
      }

      const nearVal = state.currentNear;
      const pushVal = state.currentPush;
      const lean = TILT[index % TILT.length];
      const scale = 1 + nearVal * MAGNIFICATION;
      const y = -nearVal * LIFT * tileW;
      const rotate = lean * (1 - nearVal);

      const inner = innerRefs.current[index];
      if (inner) {
        inner.style.transform = `translate3d(${pushVal.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
      }
    });

    const activeIdx = activeIndexRef.current;
    if (activeIdx !== null && centers[activeIdx] !== undefined && tooltipRef.current) {
      const targetCenter = centers[activeIdx];
      tooltipXRef.current += (targetCenter - tooltipXRef.current) * (reducedMotionRef.current ? 1 : 0.26);
      if (Math.abs(targetCenter - tooltipXRef.current) > 0.25) {
        stillMoving = true;
      } else {
        tooltipXRef.current = targetCenter;
      }
      tooltipRef.current.style.transform = `translate3d(calc(${tooltipXRef.current.toFixed(1)}px - 50%), 0, 0)`;
    }

    if (stillMoving) {
      rafRef.current = window.requestAnimationFrame(step);
    }
  }, []);

  const wakeLoop = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(applyFrame);
    }
  }, [applyFrame]);

  const activateAtIndex = useCallback(
    (index: number) => {
      if (centersRef.current.length === 0) measure();
      const center = centersRef.current[index];
      if (center === undefined) return;
      pointerXRef.current = center;
      if (activeIndexRef.current !== index) {
        const wasHidden = activeIndexRef.current === null;
        activeIndexRef.current = index;
        if (wasHidden) {
          tooltipXRef.current = center;
          if (tooltipRef.current) {
            tooltipRef.current.style.transform = `translate3d(calc(${center.toFixed(1)}px - 50%), 0, 0)`;
          }
        }
        setHoveredTool(DOCK_TOOLS[index]);
        setTooltipVisible(true);
      }
      wakeLoop();
    },
    [measure, wakeLoop]
  );

  const trackClientX = useCallback(
    (clientX: number) => {
      const rail = railRef.current;
      if (!rail) return;
      if (centersRef.current.length === 0) measure();
      const rect = rail.getBoundingClientRect();
      const x = clientX - rect.left;
      pointerXRef.current = x;

      const centers = centersRef.current;
      let nearest = 0;
      for (let i = 1; i < centers.length; i++) {
        if (Math.abs(x - centers[i]) < Math.abs(x - centers[nearest])) {
          nearest = i;
        }
      }

      if (nearest !== activeIndexRef.current) {
        const wasHidden = activeIndexRef.current === null;
        activeIndexRef.current = nearest;
        if (wasHidden && centers[nearest] !== undefined) {
          tooltipXRef.current = centers[nearest];
          if (tooltipRef.current) {
            tooltipRef.current.style.transform = `translate3d(calc(${centers[nearest].toFixed(1)}px - 50%), 0, 0)`;
          }
        }
        setHoveredTool(DOCK_TOOLS[nearest]);
        setTooltipVisible(true);
      }

      wakeLoop();
    },
    [measure, wakeLoop]
  );

  const release = useCallback(() => {
    pointerXRef.current = Number.POSITIVE_INFINITY;
    activeIndexRef.current = null;
    setTooltipVisible(false);
    wakeLoop();
  }, [wakeLoop]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const initTimer = window.setTimeout(() => {
      measure();
      applyFrame();
    }, 40);

    const handleResize = () => {
      measure();
      wakeLoop();
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') release();
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [applyFrame, measure, release, wakeLoop]);

  return (
    <div className="mb-10 rounded-3xl border border-neutral-200 dark:border-white/15 bg-white/80 dark:bg-ink-panel/90 px-4 sm:px-8 pt-5 pb-6 transition-colors">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-0.5 rounded-full bg-amber-600 dark:bg-amber-500" />
          <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.12em] text-neutral-700 dark:text-bone">
            {isId ? 'Dock Stack Interaktif' : 'Interactive Stack Dock'}
          </span>
          <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
            [{String(DOCK_TOOLS.length).padStart(2, '0')}]
          </span>
        </div>

        <span className="font-sans text-[11px] text-neutral-600 dark:text-neutral-400">
          {isId ? 'Klik ikon untuk sorot domain & konteks proyek' : 'Click any tile to focus domain & project context'}
        </span>
      </div>

      {/* Scroll-safe Dock Stage */}
      <div className="w-full overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max min-w-full justify-center px-6">
          <div
            className="dock-stage relative w-fit"
            style={{ ['--tool-dock-rise' as string]: '0.47' }}
          >
            {/* Gliding Spring Tooltip */}
            <div
              ref={tooltipRef}
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[calc(var(--tool-dock-size)*(1+0.47)+0.55rem)] left-0 z-50 whitespace-nowrap rounded-lg border border-neutral-800/90 dark:border-white/15 bg-[#141210] dark:bg-ink-inset px-2.5 py-1 text-xs font-medium text-[#F4F1EA] shadow-lg transition-opacity duration-200 ${
                tooltipVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="font-display font-semibold">{hoveredTool?.label || DOCK_TOOLS[0].label}</span>
              <span className="ml-1.5 font-mono text-[10px] text-amber-400">
                {hoveredTool?.domainId || DOCK_TOOLS[0].domainId}
              </span>
              <span className="absolute -bottom-[5px] left-1/2 -ml-[4.5px] h-[9px] w-[9px] rotate-45 rounded-br-[2px] border-r border-b border-neutral-800/90 dark:border-white/15 bg-[#141210] dark:bg-ink-inset" />
            </div>

            {/* Tilted Overlapping Dock Rail */}
            <ul
              ref={railRef}
              role="list"
              aria-label={isId ? 'Dock tumpukan teknologi utama' : 'Primary technology stack dock'}
              onPointerMove={(e) => trackClientX(e.clientX)}
              onPointerDown={(e) => trackClientX(e.clientX)}
              onPointerLeave={release}
              onPointerCancel={release}
              className="relative flex w-fit touch-pan-y select-none cursor-pointer"
            >
              {DOCK_TOOLS.map((tool, index) => {
                const isSelected = selectedToolId === tool.id;
                const isDomainMatched =
                  focusedDomain !== 'ALL' && focusedDomain === tool.domainId;
                const isMuted =
                  focusedDomain !== 'ALL' && !isDomainMatched && !isSelected;

                return (
                  <li
                    key={tool.id}
                    className="dock-tile-enter relative flex"
                    style={{
                      zIndex: isSelected ? DOCK_TOOLS.length + 2 : DOCK_TOOLS.length - index,
                      animationDelay: `${index * 36}ms`,
                      marginLeft:
                        index === 0 ? '0px' : `calc(var(--tool-dock-size) * ${-OVERLAP})`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectTool(isSelected ? null : tool)}
                      onFocus={() => activateAtIndex(index)}
                      onBlur={release}
                      aria-pressed={isSelected}
                      aria-label={`${tool.label} — ${isId ? tool.domainLabel.id : tool.domainLabel.en}`}
                      className="group relative border-0 bg-transparent p-0 focus-visible:outline-none cursor-pointer"
                    >
                      <span
                        ref={(el) => {
                          innerRefs.current[index] = el;
                        }}
                        className="dock-inner block origin-bottom will-change-transform select-none"
                        style={{
                          width: 'var(--tool-dock-size)',
                          height: 'var(--tool-dock-size)',
                        }}
                      >
                        <span
                          className={`dock-tile-shell relative grid h-full w-full place-items-center overflow-hidden transition-[filter,box-shadow] duration-200 ${tool.tileBg} ${
                            isSelected
                              ? 'is-selected'
                              : isDomainMatched
                              ? 'is-domain-matched'
                              : isMuted
                              ? 'saturate-[0.3] brightness-[0.68] hover:saturate-100 hover:brightness-100'
                              : ''
                          }`}
                        >
                          {tool.renderIcon()}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Live Project Context Readout */}
      <div className="mt-4 pt-3.5 border-t border-neutral-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs min-h-[38px]">
        {selectedTool ? (
          <>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-600/10 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 font-mono text-[10.5px] font-bold">
                {isId ? selectedTool.domainLabel.id : selectedTool.domainLabel.en}
              </span>
              <span className="font-display font-bold text-[#141210] dark:text-[#F4F1EA]">
                {selectedTool.label}
              </span>
              <span className="text-neutral-700 dark:text-neutral-300">
                {isId ? selectedTool.context.id : selectedTool.context.en}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onSelectTool(null)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-neutral-300 dark:border-white/15 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3 h-3" />
              <span>{isId ? 'Reset' : 'Clear'}</span>
            </button>
          </>
        ) : (
          <p className="text-neutral-600 dark:text-neutral-400">
            {isId
              ? '12 teknologi inti yang dipakai langsung dalam produksi web, mobile Android, dan IoT.'
              : '12 core technologies actively shipped across production web, Android mobile, and IoT systems.'}
          </p>
        )}
      </div>
    </div>
  );
};

export default TechToolDock;
