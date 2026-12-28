import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface ActionPillButtonProps {
  children: ReactNode;
  variant?: 'forest' | 'charcoal' | 'lime' | 'outline-light';
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function ActionPillButton({
  children,
  variant = 'forest',
  to,
  href,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}: ActionPillButtonProps) {
  const baseStyles =
    'group inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 font-display text-[0.95rem] font-bold tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] cursor-pointer';

  const variants = {
    forest:
      'bg-[#12552A] text-white hover:bg-[#0d4220] shadow-md shadow-[#12552A]/15 focus-visible:outline-[#12552A]',
    charcoal:
      'bg-[#202522] text-white hover:bg-[#111412] shadow-md shadow-black/15 focus-visible:outline-[#202522]',
    lime: 'bg-[#E2F72F] text-[#202522] hover:bg-[#eafc52] shadow-sm focus-visible:outline-[#E2F72F]',
    'outline-light':
      'border border-white/45 bg-white/12 text-white backdrop-blur-xs hover:bg-white/22 focus-visible:outline-white',
  };

  const badgeVariants = {
    forest: 'bg-[#E2F72F] text-[#202522]',
    charcoal: 'bg-[#E2F72F] text-[#202522]',
    lime: 'bg-[#12552A] text-white',
    'outline-light': 'bg-white text-[#12552A]',
  };

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${badgeVariants[variant]}`}
      >
        <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
