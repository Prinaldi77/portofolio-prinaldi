import React from 'react';

interface SectionHeaderProps {
  sectionNumber: string;
  totalSections?: string;
  title?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  sectionNumber,
  totalSections = '06',
  title,
  className = '',
}) => {
  return (
    <div
      className={`w-full border-t border-neutral-200 dark:border-white/10 pt-4 mb-8 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="shrink-0 self-center rounded-full bg-black px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-white dark:bg-white dark:text-black">
            Bagian <span className="font-mono tracking-normal">{sectionNumber}</span>
          </span>
          {title && (
            <span className="truncate font-serif text-lg italic leading-none text-black dark:text-[#FFFDF8] sm:text-[21px]">
              {title}
            </span>
          )}
        </div>

        <div className="relative shrink-0 px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-neutral-600 dark:text-bone before:absolute before:left-0 before:top-0 before:h-2.5 before:w-2.5 before:border-l-2 before:border-t-2 before:border-amber-600 after:absolute after:bottom-0 after:right-0 after:h-2.5 after:w-2.5 after:border-b-2 after:border-r-2 after:border-amber-600 dark:before:border-amber-500 dark:after:border-amber-500">
          <span>{sectionNumber}</span>
          <span className="mx-0.5 text-neutral-400 dark:text-neutral-500">/</span>
          <span>{totalSections}</span>
        </div>
      </div>
    </div>
  );
};

export default SectionHeader;
