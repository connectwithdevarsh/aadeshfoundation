import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  HERO_IMAGES,
  HERO_PREVIEW_CARD,
} from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { ActionPillButton } from '../common/ActionPillButton';

interface HeroSectionProps {
  onOpenPreview: () => void;
}

const SLIDE_INTERVAL_MS = 4500;

export function HeroSection({ onOpenPreview }: HeroSectionProps) {
  const { t, language } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const slides = t.hero.slides;

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, slides.length]);

  const currentSlide = slides[activeSlide] ?? slides[0];
  const currentImg =
    HERO_IMAGES[currentSlide.id as keyof typeof HERO_IMAGES] ?? HERO_IMAGES['meal-care'];

  const slideSelectLabel =
    language === 'gu'
      ? 'સ્લાઇડ પસંદ કરો'
      : language === 'hi'
        ? 'स्लाइड चुनें'
        : 'Select slide';

  return (
    <section className="px-2.5 pt-2 sm:px-5 sm:pt-3 lg:px-7">
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[24px] bg-[#0AB51A] text-white shadow-[0_24px_60px_rgba(10,181,26,0.22)] sm:rounded-[34px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-[#E2F72F]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#12552A]/28 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1220px] px-5 pt-24 pb-20 sm:px-8 sm:pt-32 sm:pb-24 lg:px-10 lg:pt-34 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
            {/* Left Editorial Column */}
            <div className="relative z-10 lg:col-span-6">
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-[#12552A]/35 px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-wide text-white/95 backdrop-blur-sm sm:text-xs"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#E2F72F]"
                  aria-hidden="true"
                />
                <span className="truncate">{t.hero.badge}</span>
              </motion.span>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="font-display text-[2.35rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.35rem]"
              >
                {t.hero.headlineLine1}
                <br />
                {t.hero.headlineLine2}
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-4 max-w-[34rem] text-[0.98rem] leading-[1.6] text-white/92 sm:mt-5 sm:text-[1.12rem]"
              >
                {t.hero.subtitle}
              </motion.p>

              {/* Action CTAs + Compact 2026 Preview Card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8"
              >
                <ActionPillButton to="/our-work" variant="forest">
                  {t.hero.ctaMission}
                </ActionPillButton>

                <a
                  href="#donate-upi"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E2F72F] px-5 py-3 font-display text-sm font-bold text-[#12552A] shadow-md transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{t.hero.ctaDonate}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <ActionPillButton to="/get-involved" variant="outline-light">
                  {t.hero.ctaInvolved}
                </ActionPillButton>
              </motion.div>

              {/* Decorative hand-drawn curved arrow + Video-Style Story Card */}
              <div className="mt-6 flex items-center gap-3 sm:mt-8 lg:justify-end">
                <svg
                  aria-hidden="true"
                  className="hidden h-14 w-20 shrink-0 text-[#E2F72F] sm:block"
                  viewBox="0 0 110 72"
                  fill="none"
                >
                  <path
                    d="M8 10C40 4 64 16 62 36C60 50 44 50 42 40C40 31 54 27 72 38C82 44 90 54 96 64"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M86 60L97 65L99 53"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <button
                  type="button"
                  onClick={onOpenPreview}
                  aria-label={`${t.hero.previewLabel}: ${t.hero.previewTitle}`}
                  className="group relative flex w-full max-w-[270px] cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border border-white/30 bg-[#12552A]/85 p-2 text-left shadow-lg backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#12552A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2F72F] sm:w-[250px] sm:p-2"
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-22">
                    <img
                      src={HERO_PREVIEW_CARD.image}
                      alt={t.hero.previewTitle}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#12552A] shadow transition-transform duration-200 group-hover:scale-110">
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0 pr-1.5">
                    <span className="block text-[0.65rem] font-bold tracking-wider text-[#E2F72F] uppercase">
                      {t.hero.previewLabel}
                    </span>
                    <span className="mt-0.5 block font-display text-xs leading-snug font-bold text-white">
                      {t.hero.previewTitle}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Cinematic Photograph Frame with Smooth Crossfade */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[560px] overflow-hidden rounded-[22px] border border-white/25 bg-[#12552A] shadow-[0_22px_50px_rgba(10,55,20,0.3)] sm:rounded-[28px]">
                <div className="relative aspect-[16/10] w-full sm:aspect-[4/3.65]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide.id}
                      src={currentImg.src}
                      alt={currentImg.alt}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#102618]/85 via-[#102618]/35 to-transparent"
                  />

                  <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-[#12552A]/75 px-3 py-1 text-xs font-bold tracking-wide text-white backdrop-blur-md">
                    {currentSlide.tag}
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3 sm:inset-x-5 sm:bottom-5 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-xs text-xs leading-snug font-medium text-white/95 sm:text-sm">
                      {currentSlide.caption}
                    </p>

                    <div
                      className="flex items-center gap-1.5 self-start rounded-full bg-black/30 px-2.5 py-1.5 backdrop-blur-sm sm:self-auto"
                      role="tablist"
                      aria-label={slideSelectLabel}
                    >
                      {slides.map((slide, idx) => {
                        const isActive = idx === activeSlide;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`${slide.tag}: ${slide.caption}`}
                            onClick={() => setActiveSlide(idx)}
                            className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                              isActive
                                ? 'w-6 bg-[#E2F72F]'
                                : 'w-2 bg-white/55 hover:bg-white'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
