import React from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-600 dark:text-bone ${className}`}
  >
    <span aria-hidden="true" className="h-2.5 w-0.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-500" />
    <span>{children}</span>
  </span>
);

export default SectionLabel;
