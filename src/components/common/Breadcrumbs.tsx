import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from '../../i18n';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'on-dark' | 'on-light';
}

export function Breadcrumbs({ items, tone = 'on-dark' }: BreadcrumbsProps) {
  const { language } = useTranslation();
  const linkClass =
    tone === 'on-dark'
      ? 'text-white/80 hover:text-[#F5B056]'
      : 'text-[#0D6E6E]/80 hover:text-[#0D2622]';
  const currentClass =
    tone === 'on-dark' ? 'text-white font-semibold' : 'text-[#0D2622] font-semibold';
  const sepClass = tone === 'on-dark' ? 'text-white/50' : 'text-[#0D6E6E]/40';
  const navLabel =
    language === 'gu' ? 'નેવિગેશન માર્ગ' : language === 'hi' ? 'नेविगेशन पथ' : 'Breadcrumb';

  return (
    <nav aria-label={navLabel} className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={`${item.label}-${idx}`}>
              <li>
                {item.href && !isLast ? (
                  <Link
                    to={item.href}
                    className={`transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkClass}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={isLast ? 'page' : undefined} className={currentClass}>
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li aria-hidden="true" className={sepClass}>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
