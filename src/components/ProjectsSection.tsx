import React, { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Search,
  X,
  LayoutGrid,
  Globe,
  Smartphone,
  Sparkles,
  FolderSearch,
  Maximize2,
  ShieldCheck,
  Monitor,
  Layers,
} from 'lucide-react';
import type { Project, Language } from '../types/portfolio';
import SectionHeader from './SectionHeader';
import SectionLabel from './SectionLabel';
import CircularProjectGallery, { type GallerySlideItem } from './CircularProjectGallery';

interface ProjectsSectionProps {
  projects?: Project[];
  currentLang?: Language;
  header?: {
    eyebrow?: string;
    badge?: string;
    title: string;
    description?: string;
  };
}

type CategoryFilter = 'ALL' | 'WEB' | 'MOBILE' | 'COMMERCIAL';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const CornerIndexBadge: React.FC<{ index: string }> = ({ index }) => (
  <span className="relative px-2 py-0.5 font-mono text-[10px] font-bold text-[#141210] dark:text-[#F4F1EA] before:absolute before:left-0 before:top-0 before:h-2 before:w-2 before:border-l-2 before:border-t-2 before:border-amber-600 dark:before:border-amber-500 after:absolute after:bottom-0 after:right-0 after:h-2 after:w-2 after:border-b-2 after:border-r-2 after:border-amber-600 dark:after:border-amber-500 shrink-0">
    {index}
  </span>
);

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects = [],
  currentLang = 'id',
}) => {
  const isId = currentLang === 'id';
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [lightboxVariant, setLightboxVariant] = useState<'primary' | 'secondary'>('primary');
  const highlightTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== undefined) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  // Lock body scroll & bind Escape key when Lightbox modal is open
  useEffect(() => {
    if (!lightboxProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxProject]);

  const openLightbox = (project: Project, variant: 'primary' | 'secondary' = 'primary') => {
    setLightboxVariant(variant);
    setLightboxProject(project);
  };

  const filterOptions: { id: CategoryFilter; label: string; icon: React.ReactNode }[] = [
    {
      id: 'ALL',
      label: isId ? 'SEMUA KARYA' : 'ALL WORKS',
      icon: <LayoutGrid className="w-3.5 h-3.5" />,
    },
    {
      id: 'WEB',
      label: isId ? 'SISTEM WEB' : 'WEB SYSTEMS',
      icon: <Globe className="w-3.5 h-3.5" />,
    },
    {
      id: 'MOBILE',
      label: isId ? 'MOBILE ANDROID' : 'MOBILE APPS',
      icon: <Smartphone className="w-3.5 h-3.5" />,
    },
    {
      id: 'COMMERCIAL',
      label: isId ? 'KOMERSIAL' : 'COMMERCIAL',
      icon: <Sparkles className="w-3.5 h-3.5" />,
    },
  ];

  // 9 collaborated slides mixing fresh live production captures & device mockups across all 5 projects
  const galleryItems: readonly GallerySlideItem[] = useMemo(
    () => [
      {
        id: 'slide-agp-live',
        projectId: 'project-1',
        image: '/projects/live-kirani-agp.png',
        title: 'KIRANI AGP (Live)',
        subtitle: isId
          ? 'Portal produksi kiraniagp.my.id — RBAC 3 role & OWASP Grade A+'
          : 'Live production portal at kiraniagp.my.id — 3-role RBAC & OWASP Grade A+',
        category: 'OWASP A+ · RBAC',
      },
      {
        id: 'slide-siminv-mockup',
        projectId: 'project-2',
        image: '/projects/mockup-siminv.png',
        title: 'SIMINV · SMPN 2 Katapang',
        subtitle: isId
          ? 'Inventaris & sirkulasi barang (Laravel 13 · Inertia · React 19 · PostgreSQL)'
          : 'Asset inventory & borrowing platform (Laravel 13 · Inertia · React 19 · PostgreSQL)',
        category: 'LARAVEL 13 · QR KIR',
      },
      {
        id: 'slide-pramuka-live',
        projectId: 'project-3',
        image: '/projects/live-pramuka-katapang.png',
        title: 'Pramuka Katapang (Live)',
        subtitle: isId
          ? 'Next.js 15 + presensi Rotating QR Code HMAC-SHA256 tiap 60 detik'
          : 'Next.js 15 portal with 60s rotating HMAC-SHA256 QR attendance',
        category: 'HMAC-SHA256 60s QR',
      },
      {
        id: 'slide-photobooth-live',
        projectId: 'project-4',
        image: '/projects/live-photobooth-karta.png',
        title: 'Photobooth Karta (Live)',
        subtitle: isId
          ? 'Kios web iPad HUT RI 81 dengan gestur 5 jari aktif & unduh instan via QR'
          : 'iPad web kiosk for HUT RI 81 with 5-finger gesture trigger & QR delivery',
        category: '5-FINGER GESTURE',
      },
      {
        id: 'slide-dompetku-hero',
        projectId: 'project-5',
        image: '/projects/dompetku-portfolio-hero-mobile.png',
        title: 'DompetKu Mobile',
        subtitle: isId
          ? 'Keuangan Android offline-first berbasis SQLite Drift ledger & biometrik'
          : 'Offline-first Android finance ledger with Drift SQLite & biometrics',
        category: 'OFFLINE-FIRST',
      },
      {
        id: 'slide-agp-mockup',
        projectId: 'project-1',
        image: '/projects/mockup-agp.jpg',
        title: 'AGP · Device Mockup',
        subtitle: isId
          ? 'Pratinjau responsif live scoreboard di laptop & ponsel panitia'
          : 'Responsive live scoreboard preview across desktop and mobile devices',
        category: 'WEB FULL-STACK',
      },
      {
        id: 'slide-dompetku-screens',
        projectId: 'project-5',
        image: '/projects/dompetku-portfolio-screens_1793185652419_7756188a.png',
        title: 'DompetKu · Alur Layar',
        subtitle: isId
          ? 'Kunci PIN + sidik jari, rincian kategori, dan backup file berintegritas'
          : 'PIN + biometric lock, category analytics, and integrity-checked backups',
        category: 'FLUTTER / M3',
      },
      {
        id: 'slide-photobooth-mockup',
        projectId: 'project-4',
        image: '/projects/mockup-photobooth.jpg',
        title: 'Photobooth · Mockup',
        subtitle: isId
          ? 'Pemilihan bingkai tematik & pengiriman strip foto langsung ke galeri ponsel'
          : 'Thematic frame selector and instant photo strip delivery via QR scan',
        category: 'WEB KOMERSIAL',
      },
      {
        id: 'slide-katapang-mockup',
        projectId: 'project-3',
        image: '/projects/mockup-katapang.jpg',
        title: 'Katapang · Mockup',
        subtitle: isId
          ? 'Arsip jadwal kegiatan rutin & sistem presensi berbasis browser mobile'
          : 'Scout activity portal and mobile browser QR scanner mockup',
        category: 'PORTAL WEB',
      },
    ],
    [isId]
  );

  // Filter projects by category and search query
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const catUpper = project.category.toUpperCase();
      const titleUpper = project.title.toUpperCase();

      const matchesCategory =
        activeFilter === 'ALL' ||
        (activeFilter === 'MOBILE' &&
          (catUpper.includes('MOBILE') ||
            project.tags.some((t) => t.toLowerCase().includes('flutter')))) ||
        (activeFilter === 'COMMERCIAL' &&
          (catUpper.includes('KOMERSIAL') ||
            catUpper.includes('COMMERCIAL') ||
            titleUpper.includes('PHOTOBOOTH'))) ||
        (activeFilter === 'WEB' &&
          !catUpper.includes('MOBILE') &&
          !catUpper.includes('KOMERSIAL') &&
          !catUpper.includes('COMMERCIAL'));

      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory;

      const matchesSearch =
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        (project.highlight?.toLowerCase().includes(q) ?? false) ||
        project.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  const handleResetFilter = () => {
    setActiveFilter('ALL');
    setSearchQuery('');
  };

  const handleJumpToProject = (projectId: string) => {
    const isCurrentlyVisible = filteredProjects.some((p) => p.id === projectId);
    if (!isCurrentlyVisible) {
      setActiveFilter('ALL');
      setSearchQuery('');
    }

    setHighlightedProjectId(projectId);
    if (highlightTimerRef.current !== undefined) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedProjectId(null);
    }, 2400);

    window.requestAnimationFrame(() => {
      const targetEl = document.getElementById(`project-card-${projectId}`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const showFlagshipSpread =
    activeFilter === 'ALL' && !searchQuery.trim() && filteredProjects.length > 0;
  const flagshipProject = showFlagshipSpread ? filteredProjects[0] : null;
  const gridProjects = showFlagshipSpread ? filteredProjects.slice(1) : filteredProjects;

  const renderShowcaseFrame = (
    project: Project,
    formattedIndex: string,
    isFlagship: boolean
  ) => {
    const isBrowser = project.visualMode === 'browser';

    return (
      <div
        className={`relative flex flex-col overflow-hidden bg-neutral-100 dark:bg-ink-inset border-b border-neutral-200 dark:border-white/10 ${
          isFlagship ? 'lg:border-b-0 lg:border-r h-full' : ''
        }`}
      >
        {/* Unified Editorial Frame Bar (Browser Chrome OR Device Stage Header) */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-neutral-200/80 dark:border-white/10 bg-white/80 dark:bg-ink-deep/90 select-none shrink-0">
          {isBrowser ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-white/20" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-ink-raised border border-neutral-200 dark:border-white/10 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="font-mono text-[10px] font-semibold text-neutral-700 dark:text-bone truncate">
                  {project.displayUrl || 'live'}
                </span>
              </div>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 min-w-0">
              <Monitor className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500 shrink-0" />
              <span className="font-mono text-[10px] font-bold tracking-[0.06em] uppercase text-neutral-700 dark:text-bone truncate">
                {project.highlight || project.category}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {project.secondaryImageUrl && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-ink-raised border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-bone font-mono text-[9.5px] font-semibold">
                <Layers className="w-2.5 h-2.5 text-amber-600 dark:text-amber-400" />
                <span>{isId ? '2 view' : '2 views'}</span>
              </span>
            )}
            {project.demoUrl && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-mono text-[9.5px] font-bold uppercase tracking-wider">
                LIVE
              </span>
            )}
            <CornerIndexBadge index={formattedIndex} />
          </div>
        </div>

        {/* Clickable Image Stage with Zoom Trigger */}
        <button
          type="button"
          onClick={() => openLightbox(project, 'primary')}
          aria-label={
            isId
              ? `Perbesar pratinjau ${project.title}`
              : `Inspect preview for ${project.title}`
          }
          className={`group/img relative w-full block overflow-hidden text-left cursor-zoom-in focus-visible:outline-none ${
            isFlagship ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
            loading="lazy"
            decoding="async"
          />

          {/* Subtle bottom vignette on hover + Zoom pill */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />

          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#100E0C]/85 backdrop-blur-md border border-white/20 text-[#F4F1EA] font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] opacity-0 translate-y-1 group-hover/img:opacity-100 group-hover/img:translate-y-0 transition-all duration-300">
            <Maximize2 className="w-3 h-3 text-amber-400" />
            <span>{isId ? 'Perbesar' : 'Zoom'}</span>
          </span>
        </button>
      </div>
    );
  };

  const renderProjectActions = (project: Project) => (
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 sm:px-5 min-h-[42px] rounded-full bg-black text-white dark:bg-white dark:text-black font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] hover:opacity-90 transition-opacity"
        >
          <span>{isId ? 'Lihat Demo' : 'Live Demo'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-4 sm:px-5 min-h-[42px] rounded-full font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] transition-colors ${
            project.demoUrl
              ? 'border border-neutral-300 dark:border-white/15 bg-white dark:bg-ink-raised text-[#141210] dark:text-[#F4F1EA] hover:border-black dark:hover:border-white'
              : 'bg-black text-white dark:bg-white dark:text-black hover:opacity-90'
          }`}
        >
          <GithubIcon />
          <span>{isId ? 'Repositori GitHub' : 'GitHub Repo'}</span>
        </a>
      )}

      {project.caseStudyUrl && project.caseStudyUrl !== project.githubUrl && (
        <a
          href={project.caseStudyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-ink-raised text-[#141210] dark:text-[#F4F1EA] font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] hover:border-amber-600 dark:hover:border-amber-500 transition-colors"
        >
          <span>{isId ? 'Dokumentasi' : 'Docs / PRD'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );

  return (
    <section
      id="projects"
      aria-label="Karya Pilihan"
      className="py-16 sm:py-24 bg-transparent text-black dark:text-white transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Standard Section Header */}
        <SectionHeader
          sectionNumber="04"
          totalSections="06"
          title={isId ? 'Karya Terpilih & Arsip' : 'Selected Works & Archive'}
          className="mb-10 sm:mb-12"
        />

        {/* Editorial Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <SectionLabel className="mb-2">
              {String(projects.length).padStart(2, '0')}{' '}
              {isId
                ? 'sistem terdokumentasi · live & mockup'
                : 'documented systems · live & mockups'}
            </SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-black dark:text-white leading-[1.06]">
              {isId ? 'EKSPLORASI KARYA & REKAYASA' : 'SELECTED SYSTEMS & ARCHIVE'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-normal max-w-2xl">
              {isId
                ? 'Kolaborasi tangkapan layar produksi langsung dan mockup perangkat dari 5 proyek utama di GitHub — lengkap dengan tautan live demo, dokumentasi arsitektur, dan zoom pratinjau.'
                : 'A curated mix of fresh live production captures and device mockups across 5 flagship GitHub systems — complete with live demos, architecture docs, and fullscreen preview.'}
            </p>
          </div>
        </div>

        {/* Interactive Curved 3D WebGL Gallery */}
        <CircularProjectGallery
          items={galleryItems}
          currentLang={currentLang}
          onSelectProject={handleJumpToProject}
        />

        {/* Theme-Aware Search & Sliding Category Filter Control Bar */}
        <div className="mb-12 sm:mb-14 p-4 sm:p-5 rounded-3xl border border-neutral-200 dark:border-white/15 bg-white/85 dark:bg-ink-panel flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 transition-colors">
          {/* Search Input */}
          <div className="flex-1 flex items-center gap-2 px-4 min-h-[44px] rounded-full border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-ink-inset focus-within:border-amber-600 dark:focus-within:border-amber-500 transition-colors">
            <Search className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isId ? 'Cari proyek atau teknologi' : 'Search projects or stack'}
              placeholder={
                isId
                  ? 'Cari proyek atau stack (mis. Laravel, OWASP, QR, Flutter)...'
                  : 'Search project or stack (e.g. Laravel, OWASP, QR, Flutter)...'
              }
              className="w-full bg-transparent text-xs sm:text-sm font-mono text-[#141210] dark:text-[#F4F1EA] placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-none py-2"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={isId ? 'Hapus pencarian' : 'Clear search'}
                className="p-1 text-neutral-500 hover:text-black dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <span className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-500 shrink-0">
              {String(filteredProjects.length).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          {/* Sliding Category Filter Pills (layoutId) */}
          <div
            role="tablist"
            aria-label={isId ? 'Filter Kategori Proyek' : 'Project Category Filter'}
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl sm:rounded-full border border-neutral-200 dark:border-white/15 bg-neutral-100 dark:bg-ink-raised"
          >
            {filterOptions.map((opt) => {
              const isActive = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`relative px-3.5 min-h-[36px] rounded-full font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white dark:text-black'
                      : 'text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-black dark:bg-white -z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Redesigned Editorial Case-Study Bento Grid */}
        <div id="project-list-anchor" className="scroll-mt-28">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-12 rounded-3xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-ink-panel text-center max-w-xl mx-auto"
            >
              <div className="w-12 h-12 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center mx-auto mb-4">
                <FolderSearch className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-black dark:text-white">
                {isId ? 'Tidak Ada Proyek yang Cocok' : 'No Matching Projects Found'}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {isId
                  ? `Pencarian "${searchQuery}" pada kategori ${activeFilter} belum memiliki hasil. Reset filter untuk menampilkan seluruh sistem.`
                  : `No projects matched "${searchQuery}" under ${activeFilter}. Reset the filter to view all documented systems.`}
              </p>
              <button
                type="button"
                onClick={handleResetFilter}
                className="mt-6 inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-black text-white dark:bg-white dark:text-black font-sans text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                <span>{isId ? 'RESET PENCARIAN & FILTER' : 'RESET SEARCH & FILTER'}</span>
              </button>
            </motion.div>
          ) : (
            <div className="space-y-7">
              {/* 1. Full-Width 12-Column Flagship Case Spread (Default ALL View) */}
              {flagshipProject && (
                <motion.article
                  id={`project-card-${flagshipProject.id}`}
                  layout="position"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border bg-white dark:bg-ink-panel transition-all duration-300 scroll-mt-28 ${
                    highlightedProjectId === flagshipProject.id
                      ? 'border-amber-500 ring-2 ring-amber-500/45'
                      : 'border-neutral-200 dark:border-white/15 hover:border-black dark:hover:border-white/40'
                  }`}
                >
                  <div className="lg:col-span-7">
                    {renderShowcaseFrame(flagshipProject, '01', true)}
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600/10 dark:bg-amber-500/15 border border-amber-600/20 dark:border-amber-500/25 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-[0.06em]">
                          <ShieldCheck className="w-3 h-3" />
                          <span>{flagshipProject.highlight || (isId ? 'UTAMA' : 'FLAGSHIP')}</span>
                        </span>
                        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-600 dark:text-neutral-400">
                          {flagshipProject.category}
                        </span>
                      </div>

                      <h3 className="font-display font-black text-2xl sm:text-[28px] tracking-tight text-[#141210] dark:text-[#F4F1EA] leading-[1.12]">
                        {flagshipProject.title}
                      </h3>

                      <p className="mt-3.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {flagshipProject.description}
                      </p>

                      {flagshipProject.metrics && flagshipProject.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-neutral-200 dark:border-white/10 font-mono">
                          {flagshipProject.metrics.map((metric, mIdx) => (
                            <div key={mIdx} className="min-w-0">
                              <span className="block text-[9.5px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                                {metric.label}
                              </span>
                              <span className="mt-0.5 block text-[11px] font-bold text-[#141210] dark:text-[#F4F1EA] truncate">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 pt-3.5 border-t border-neutral-200/80 dark:border-white/10">
                        <p className="font-mono text-[11px] font-medium text-neutral-600 dark:text-bone leading-relaxed">
                          {flagshipProject.tags.join(' · ')}
                        </p>
                      </div>
                    </div>

                    {renderProjectActions(flagshipProject)}
                  </div>
                </motion.article>
              )}

              {/* 2. 2-Column Editorial Case-Study Card Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
                <AnimatePresence mode="popLayout">
                  {gridProjects.map((project, idx) => {
                    const displayNum = showFlagshipSpread ? idx + 2 : idx + 1;
                    const formattedIndex = String(displayNum).padStart(2, '0');
                    const isHighlighted = highlightedProjectId === project.id;

                    return (
                      <motion.article
                        id={`project-card-${project.id}`}
                        key={project.id}
                        layout="position"
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{
                          duration: 0.5,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`flex flex-col rounded-[28px] overflow-hidden border bg-white dark:bg-ink-panel transition-all duration-300 scroll-mt-28 ${
                          isHighlighted
                            ? 'border-amber-500 ring-2 ring-amber-500/45'
                            : 'border-neutral-200 dark:border-white/15 hover:border-black dark:hover:border-white/40'
                        }`}
                      >
                        {renderShowcaseFrame(project, formattedIndex, false)}

                        <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                              {project.highlight && (
                                <span className="px-2.5 py-0.5 rounded-full bg-amber-600/10 dark:bg-amber-500/15 border border-amber-600/20 dark:border-amber-500/25 font-mono text-[9.5px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-[0.06em]">
                                  {project.highlight}
                                </span>
                              )}
                              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.11em] text-neutral-600 dark:text-neutral-400">
                                {project.category}
                              </span>
                            </div>

                            <h3 className="font-display font-bold text-xl sm:text-[22px] tracking-tight text-[#141210] dark:text-[#F4F1EA] leading-snug">
                              {project.title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                              {project.description}
                            </p>

                            {project.metrics && project.metrics.length > 0 && (
                              <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-neutral-200 dark:border-white/10 font-mono">
                                {project.metrics.map((metric, mIdx) => (
                                  <div key={mIdx} className="min-w-0">
                                    <span className="block text-[9.5px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                                      {metric.label}
                                    </span>
                                    <span className="mt-0.5 block text-[11px] font-bold text-[#141210] dark:text-[#F4F1EA] truncate">
                                      {metric.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="mt-4 pt-3.5 border-t border-neutral-200/80 dark:border-white/10">
                              <p className="font-mono text-[11px] font-medium text-neutral-600 dark:text-bone leading-relaxed">
                                {project.tags.join(' · ')}
                              </p>
                            </div>
                          </div>

                          {renderProjectActions(project)}
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Primary/Mockup Toggle (Portaled above Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxProject && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={lightboxProject.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxProject(null)}
                className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
              >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl overflow-hidden border border-white/15 bg-ink-panel text-[#F4F1EA] shadow-2xl flex flex-col max-h-[90dvh]"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-ink-deep">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {lightboxProject.highlight && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 font-mono text-[10px] font-bold text-amber-400 uppercase">
                        {lightboxProject.highlight}
                      </span>
                    )}
                    <h3 className="font-display font-bold text-sm sm:text-base truncate">
                      {lightboxProject.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {lightboxProject.secondaryImageUrl && (
                    <div
                      role="group"
                      aria-label={isId ? 'Ganti tampilan gambar' : 'Switch preview mode'}
                      className="inline-flex items-center p-1 rounded-full border border-white/15 bg-ink-raised text-[10.5px] font-semibold"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxVariant('primary')}
                        aria-pressed={lightboxVariant === 'primary'}
                        className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                          lightboxVariant === 'primary'
                            ? 'bg-white text-black'
                            : 'text-neutral-300 hover:text-white'
                        }`}
                      >
                        {lightboxProject.visualMode === 'browser'
                          ? isId
                            ? 'Tampilan Live'
                            : 'Live View'
                          : isId
                          ? 'Utama'
                          : 'Primary'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxVariant('secondary')}
                        aria-pressed={lightboxVariant === 'secondary'}
                        className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                          lightboxVariant === 'secondary'
                            ? 'bg-white text-black'
                            : 'text-neutral-300 hover:text-white'
                        }`}
                      >
                        {isId ? 'Mockup' : 'Mockup'}
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxProject(null)}
                    aria-label={isId ? 'Tutup pratinjau' : 'Close preview'}
                    className="w-9 h-9 rounded-full border border-white/20 bg-ink-raised text-white hover:border-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Image Viewport */}
              <div className="relative flex-1 overflow-auto bg-ink-deep p-3 sm:p-5 flex items-center justify-center">
                <img
                  src={
                    lightboxVariant === 'secondary' && lightboxProject.secondaryImageUrl
                      ? lightboxProject.secondaryImageUrl
                      : lightboxProject.imageUrl
                  }
                  alt={lightboxProject.imageAlt ?? lightboxProject.title}
                  className="max-h-[68dvh] w-auto rounded-2xl border border-white/10 object-contain"
                />
              </div>

              {/* Modal Footer Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-white/10 bg-ink-panel text-xs">
                <span className="font-mono text-[11px] text-neutral-400">
                  {lightboxProject.tags.join(' · ')}
                </span>
                <div className="flex items-center gap-2">
                  {lightboxProject.demoUrl && (
                    <a
                      href={lightboxProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 min-h-[36px] rounded-full bg-white text-black font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-200 transition-colors"
                    >
                      <span>{isId ? 'Buka Live' : 'Open Live'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {lightboxProject.githubUrl && (
                    <a
                      href={lightboxProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 min-h-[36px] rounded-full border border-white/20 text-white font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] hover:border-white transition-colors"
                    >
                      <GithubIcon className="w-3 h-3" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default ProjectsSection;
