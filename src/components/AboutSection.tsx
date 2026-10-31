import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, GraduationCap, MapPin, Code2 } from 'lucide-react';
import type { Profile, Language } from '../types/portfolio';
import SectionHeader from './SectionHeader';
import SectionLabel from './SectionLabel';
import PortraitPrint from './PortraitPrint';

interface AboutSectionProps {
  personalInfo?: Profile;
  profile?: Profile;
  currentLang?: Language;
  downloadCvLabel?: string;
  hireMeLabel?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  personalInfo,
  profile,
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
    { symbol: '*', label: isId ? 'AKADEMIK IPK 3.84' : 'GPA 3.84 UNIKU', href: '#about' },
    { symbol: 'o', label: isId ? 'POTRET PROFIL FIG.01' : 'PORTRAIT FIG.01', href: '#about' },
  ];

  const portraitCaption = `FIG. 01 · ${data?.role || 'Full Stack Developer'}`;

  return (
    <section
      id="about"
      aria-label="Tentang Saya"
      className="py-16 sm:py-24 bg-transparent text-black dark:text-white transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Standard Section Header */}
        <SectionHeader
          sectionNumber="02"
          totalSections="06"
          title={isId ? 'Tentang Saya' : 'About Me'}
          className="mb-6 sm:mb-8"
        />

        {/* Top Ticker / Editorial Pill Bar (Matching 00:05 in Reference Video) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-10 border-b border-neutral-200 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {topPills.map((pill, idx) => (
              <a
                key={idx}
                href={pill.href}
                className={`inline-flex items-center gap-2 px-3.5 min-h-[38px] rounded-full font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] border transition-colors ${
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
            className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
          >
            {isId ? 'GULIR UNTUK DETAIL' : 'SCROLL FOR MORE'}
          </a>
        </div>

        {/* SCENE 2: the portrait develops out of the darkroom beside the statement */}
        <PortraitPrint
          src={photoUrl}
          alt={data?.name || 'Muhamad Prinaldi'}
          caption={portraitCaption}
        >
          <div className="flex items-center gap-2.5">
            <Code2 className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-bone">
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
            className="mt-7 inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-white text-black font-sans text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-200 transition-colors"
          >
            <span>{isId ? 'LIHAT KARYA' : 'VIEW WORK'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <div className="mt-6 inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            <MapPin className="w-3 h-3 text-amber-500" />
            <span>{data?.locationCity || 'BANDUNG, ID'}</span>
          </div>
        </PortraitPrint>

        {/* Narrative + credentials sit under the scene */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-12 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal"
          >
            <SectionLabel>
              {isId ? 'CATATAN LAPANGAN' : 'FIELD NOTES'}
            </SectionLabel>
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
                <div className="flex items-center gap-2 mb-2 text-[11px] font-semibold text-neutral-600 dark:text-bone uppercase tracking-[0.1em]">
                  <GraduationCap className="w-4 h-4 text-amber-600 dark:text-amber-500" />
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
                  <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-300 dark:text-neutral-700">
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
