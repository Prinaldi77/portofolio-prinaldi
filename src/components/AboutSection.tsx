import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, GraduationCap, MapPin, Code2 } from 'lucide-react';
import type { Profile, Project, Language } from '../types/portfolio';
import SectionHeader from './SectionHeader';
import PrintScatter, { type PrintScatterItem } from './PrintScatter';

interface AboutSectionProps {
  personalInfo?: Profile;
  profile?: Profile;
  projects?: Project[];
  currentLang?: Language;
  downloadCvLabel?: string;
  hireMeLabel?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  personalInfo,
  profile,
  projects = [],
  currentLang = 'id',
  downloadCvLabel,
}) => {
  const data = profile || personalInfo;
  const isId = currentLang === 'id';

  const photoUrl = data?.photoUrl || '/assets/photo-pribadi-print.jpg';
  const resumeUrl = data?.resumeUrl || '/resume.pdf';
  const paragraphs = data?.about || [];
  const academic = data?.academic;
  const cvBtnText = downloadCvLabel || (isId ? 'UNDUH RESUME (CV)' : 'DOWNLOAD RESUME (CV)');

  const topPills = [
    { symbol: '+', label: 'NEXT.JS & NODE.JS', href: '#skills' },
    { symbol: '#', label: 'SUPABASE & SQLITE', href: '#skills' },
    { symbol: '*', label: isId ? 'AKADEMIK IPK 3.84' : 'GPA 3.84 UNIKU', href: '#awards' },
    { symbol: 'o', label: isId ? 'POTRET PROFIL FIG.01' : 'PORTRAIT FIG.01', href: '#about' },
  ];

  const prints: PrintScatterItem[] = [
    {
      src: photoUrl,
      alt: data?.name || 'Muhamad Prinaldi',
      caption: `FIG. 01 · ${data?.role || 'Full Stack Developer'}`,
      tone: 'portrait',
    },
    ...projects.slice(0, 3).map((project, index) => ({
      src: project.imageUrl,
      alt: project.imageAlt ?? project.title,
      caption: `FIG. 0${index + 2} · ${project.category}`,
      tone: 'work' as const,
    })),
  ];

  return (
    <section
      id="about"
      aria-label="Tentang Saya"
      className="py-16 sm:py-24 bg-white dark:bg-[#050505] text-black dark:text-white transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Standard Section Header */}
        <SectionHeader
          sectionNumber="02"
          totalSections="08"
          title={isId ? 'TENTANG SAYA' : 'ABOUT ME'}
          className="mb-6 sm:mb-8"
        />

        {/* Top Ticker / Editorial Pill Bar (Matching 00:05 in Reference Video) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-10 border-b border-neutral-200 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {topPills.map((pill, idx) => (
              <a
                key={idx}
                href={pill.href}
                className={`inline-flex items-center gap-2 px-3.5 min-h-[38px] rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border transition-colors ${
                  idx === 3
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-neutral-100 text-neutral-700 border-neutral-300 dark:bg-[#121215] dark:text-neutral-300 dark:border-white/15 hover:border-black dark:hover:border-white'
                }`}
              >
                <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px] leading-none">
                  {pill.symbol}
                </span>
                <span>{pill.label}</span>
              </a>
            ))}
          </div>

          <a
            href="#skills"
            className="font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
          >
            {isId ? 'GULIR UNTUK DETAIL //' : 'SCROLL FOR MORE //'}
          </a>
        </div>

        {/* SCENE 2: prints develop and stream out of the darkroom around the statement */}
        <PrintScatter prints={prints}>
          <div className="flex items-center gap-2.5">
            <Code2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-amber-400">
              {isId ? 'PENDEKATAN REKAYASA' : 'ENGINEERING PHILOSOPHY'}
            </span>
          </div>

          <h2 className="mt-5 font-display font-black text-[38px] leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-[44px] xl:text-[58px]">
            <span className="block">{isId ? 'Merekayasa' : 'Engineering'}</span>
            <span className="block text-neutral-400">{isId ? 'Sistem Digital' : 'Functional'}</span>
            <span className="block">{isId ? 'Fungsional.' : 'Web Systems.'}</span>
          </h2>

          {data?.aboutHeadline && (
            <p className="mt-5 max-w-md text-xs leading-relaxed text-neutral-300 sm:text-sm">{data.aboutHeadline}</p>
          )}

          <a
            href="#projects"
            className="mt-7 inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-white text-black font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors"
          >
            <span>{isId ? 'LIHAT KARYA' : 'VIEW WORK'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>{data?.locationCity || 'BANDUNG, ID'}</span>
          </div>
        </PrintScatter>

        {/* Narrative + credentials sit under the scene so the print wall keeps the stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-12 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal"
          >
            <span className="block font-mono text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
              // {isId ? 'CATATAN LAPANGAN' : 'FIELD NOTES'}
            </span>
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {/* Academic Credentials */}
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-[#0F0F11] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2 text-xs font-mono font-bold text-amber-600 dark:text-amber-500 uppercase">
                  <GraduationCap className="w-4 h-4" />
                  <span>{academic?.graduationBadge || 'SEMESTER 5'}</span>
                </div>
                <div className="font-display font-bold text-base text-black dark:text-white">
                  {academic?.university || 'UNIVERSITAS KUNINGAN'}
                </div>
                <div className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                  {academic?.major || 'Teknik Informatika (Semester 5)'}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-600 dark:text-neutral-400">
                  {academic?.gpaLabel || 'IPK'}: {academic?.gpaScore || '3.84'} / 4.00
                </span>
                <span className="font-bold text-black dark:text-white">
                  {academic?.gpaStatus || 'SANGAT MEMUASKAN'}
                </span>
              </div>
            </div>

            {/* Download CV */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-black dark:border-white bg-black dark:bg-white text-white dark:text-black flex flex-col justify-between group hover:opacity-95 transition-opacity select-none"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-700">
                    CURRICULUM VITAE
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="font-display font-bold text-base sm:text-lg tracking-tight">{cvBtnText}</div>
                <div className="text-xs text-neutral-300 dark:text-neutral-700 mt-1">
                  {isId
                    ? 'Dokumen PDF lengkap (proyek, keahlian & akademik)'
                    : 'Complete PDF format (projects, stack & academic record)'}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-700 dark:border-neutral-300 flex items-center gap-2 text-xs font-mono font-bold">
                <Download className="w-3.5 h-3.5" />
                <span>resume.pdf</span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
