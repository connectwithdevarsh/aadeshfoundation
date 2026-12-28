import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  surface?: 'bright-green' | 'forest' | 'mint';
  breadcrumbs?: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  surface = 'mint',
  breadcrumbs,
  image,
  imageAlt = '',
  imageCaption,
  actions,
}: PageHeroProps) {
  const isLightSurface = surface === 'mint';

  const surfaceStyles = {
    'bright-green': 'bg-gradient-to-br from-[#0D6E6E] to-[#084A4A] text-white',
    forest: 'bg-[#074444] text-white',
    mint: 'hoperise-hero-bg text-[#0D2622] border-b border-[#0D6E6E]/10',
  };

  return (
    <section
      className={`relative overflow-hidden py-12 sm:py-16 lg:py-20 ${surfaceStyles[surface]}`}
    >
      {!isLightSurface && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#199D8E]/20 blur-3xl"
        />
      )}

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div
          className={`grid grid-cols-1 items-center gap-8 lg:gap-12 ${
            image ? 'lg:grid-cols-12' : ''
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={image ? 'lg:col-span-7' : 'max-w-3xl'}
          >
            {breadcrumbs && (
              <Breadcrumbs
                items={breadcrumbs}
                tone={isLightSurface ? 'on-light' : 'on-dark'}
              />
            )}

            {eyebrow && (
              <span
                className={`inline-block rounded-full px-3.5 py-1 font-display text-xs font-bold tracking-[0.14em] uppercase ${
                  isLightSurface
                    ? 'border border-[#0D6E6E]/18 bg-white/90 text-[#0D6E6E] shadow-xs'
                    : 'border border-white/20 bg-white/12 text-[#F5B056]'
                }`}
              >
                {eyebrow}
              </span>
            )}

            <h1
              className={`mt-4 font-display text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[3rem] lg:text-[3.4rem] ${
                isLightSurface ? 'text-[#0D2622]' : 'text-white'
              }`}
            >
              {title}
            </h1>

            <p
              className={`mt-4 max-w-2xl text-[1.02rem] leading-relaxed sm:text-[1.1rem] ${
                isLightSurface ? 'text-[#4D625E]' : 'text-[#DDF2EE]'
              }`}
            >
              {subtitle}
            </p>

            {actions && (
              <div className="mt-7 flex flex-wrap items-center gap-3.5">{actions}</div>
            )}
          </motion.div>

          {image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-[24px] border border-[#0D6E6E]/15 bg-white shadow-xl">
                <img
                  src={image}
                  alt={imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
                {imageCaption && (
                  <p
                    className={`px-4 py-2.5 text-xs font-medium ${
                      isLightSurface
                        ? 'bg-white text-[#0D6E6E]'
                        : 'bg-[#074444] text-[#DDF2EE]'
                    }`}
                  >
                    {imageCaption}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
