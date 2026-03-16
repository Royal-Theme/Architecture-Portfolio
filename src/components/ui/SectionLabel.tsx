interface SectionLabelProps {
  children: string;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase font-sans font-medium text-gold-600 dark:text-gold-400 ${className}`}
    >
      <span className="w-8 h-px bg-gold-600 dark:bg-gold-400" />
      {children}
      <span className="w-8 h-px bg-gold-600 dark:bg-gold-400" />
    </span>
  );
}
