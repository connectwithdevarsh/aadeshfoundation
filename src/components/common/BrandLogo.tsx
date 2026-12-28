import logoSrc from '../../assets/aadesh-logo.png';
import { useTranslation } from '../../i18n';

interface BrandLogoProps {
  variant?: 'on-green' | 'on-dark' | 'on-light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  variant = 'on-light',
  showTagline = false,
  size = 'md',
}: BrandLogoProps) {
  const { t } = useTranslation();
  const isLightText = variant === 'on-green' || variant === 'on-dark';

  const markSizes = {
    sm: 'h-9 w-9 p-1.5 rounded-full',
    md: 'h-10 w-10 p-1.5 rounded-full',
    lg: 'h-12 w-12 p-2 rounded-full',
  };

  const titleSizes = {
    sm: 'text-[1.05rem]',
    md: 'text-[1.12rem] sm:text-[1.2rem]',
    lg: 'text-[1.35rem]',
  };

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
          markSizes[size]
        } ${
          isLightText
            ? 'bg-white/95 shadow-sm ring-1 ring-white/30'
            : 'bg-[#E5F6EE] ring-1 ring-[#0D6E6E]/18'
        }`}
      >
        <img
          src={logoSrc}
          alt={t.common.brandName}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display font-bold tracking-[-0.02em] ${titleSizes[size]} ${
            isLightText ? 'text-white' : 'text-[#0D2622]'
          }`}
        >
          {t.common.brandName}
        </span>
        {showTagline && (
          <span
            className={`text-xs font-medium ${
              isLightText ? 'text-[#D6F2EE]' : 'text-[#526360]'
            }`}
          >
            {t.common.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
