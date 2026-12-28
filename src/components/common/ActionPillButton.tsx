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
    'group inline-flex items-center gap-2.5 rounded-full pl-5 pr-2 py-2 font-display text-[0.92rem] font-bold tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] cursor-pointer';

  const variants = {
    forest:
      'bg-[#0D6E6E] text-white hover:bg-[#095555] shadow-md shadow-[#0D6E6E]/20 focus-visible:outline-[#0D6E6E]',
    charcoal:
      'border border-[#0D6E6E]/35 bg-white text-[#0D6E6E] hover:border-[#0D6E6E] hover:bg-[#0D6E6E] hover:text-white shadow-xs focus-visible:outline-[#0D6E6E]',
    lime: 'bg-[#F09837] text-white hover:bg-[#DB8323] shadow-sm shadow-[#F09837]/25 focus-visible:outline-[#F09837]',
    'outline-light':
      'border border-white/45 bg-white/12 text-white backdrop-blur-xs hover:bg-white/22 focus-visible:outline-white',
  };

  const badgeVariants = {
    forest: 'bg-[#095555] text-white ring-1 ring-white/25',
    charcoal: 'bg-[#0D6E6E] text-white group-hover:bg-white group-hover:text-[#0D6E6E]',
    lime: 'bg-[#0D2622] text-white',
    'outline-light': 'bg-white text-[#0D6E6E]',
  };

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${badgeVariants[variant]}`}
      >
        <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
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
