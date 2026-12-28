interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const alignClass =
    align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';
  const eyebrowColor = tone === 'light' ? 'text-[#F09837]' : 'text-[#0D6E6E]';
  const titleColor = tone === 'light' ? 'text-white' : 'text-[#0D2622]';
  const subColor = tone === 'light' ? 'text-[#DDF2EE]' : 'text-[#526360]';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 font-display text-[0.72rem] font-bold tracking-[0.2em] uppercase ${eyebrowColor}`}
        >
          <span>{eyebrow}</span>
        </span>
      )}
      <h2
        className={`mt-2.5 font-display text-[1.95rem] leading-[1.12] font-extrabold tracking-[-0.025em] sm:text-[2.55rem] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3.5 text-[0.98rem] leading-relaxed sm:text-[1.02rem] ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
