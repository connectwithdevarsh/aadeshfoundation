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
  const eyebrowColor = tone === 'light' ? 'text-[#E2F72F]' : 'text-[#0A7E16]';
  const titleColor = tone === 'light' ? 'text-white' : 'text-[#12552A]';
  const subColor = tone === 'light' ? 'text-[#E8FFF4]/88' : 'text-[#202522]/78';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.18em] uppercase ${eyebrowColor}`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              tone === 'light' ? 'bg-[#E2F72F]' : 'bg-[#0AB51A]'
            }`}
          />
          <span>{eyebrow}</span>
        </span>
      )}
      <h2
        className={`mt-2.5 font-display text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.025em] sm:text-[2.55rem] ${titleColor}`}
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
