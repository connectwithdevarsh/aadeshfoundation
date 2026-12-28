import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, HeartHandshake, Play, Smile, Sparkles } from 'lucide-react';
import { HERO_IMAGES, HERO_PREVIEW_CARD } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { DonationHandAnimation } from '../hero/DonationHandAnimation';

interface HeroSectionProps {
  onOpenPreview: () => void;
}

export function HeroSection({ onOpenPreview }: HeroSectionProps) {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const heroAvatars = [
    HERO_IMAGES['meal-care'],
    HERO_IMAGES['community-aid'],
    HERO_IMAGES['health-support'],
    HERO_IMAGES['care-kits'],
  ];

  return (
    <section className="hoperise-hero-bg relative overflow-x-clip pt-6 pb-12 sm:pt-9 sm:pb-16 lg:pt-7">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Centered Editorial Hero Header (HopeRise Inspiration) */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/18 bg-white/90 px-4 py-1.5 text-xs font-bold tracking-wide text-[#0D6E6E] shadow-xs"
          >
            <span className="h-2 w-2 rounded-full bg-[#F09837]" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </motion.span>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-[2.35rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0D2622] sm:text-[3.35rem] lg:text-[4rem]"
          >
            {t.hero.headlineLine1}
            <br />
            {t.hero.headlineLine2}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-[0.98rem] leading-[1.65] text-[#4D625E] sm:text-[1.1rem]"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Centered Paired Donate CTA + Arrow Badge + Mission Link */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:mt-6"
          >
            <div className="inline-flex items-center gap-1.5">
              <a
                href="#donate-upi"
                className="inline-flex items-center rounded-full bg-[#0D6E6E] px-6 py-3 font-display text-sm font-bold text-white shadow-md shadow-[#0D6E6E]/20 transition-all hover:bg-[#095555]"
              >
                {t.common.donateNow}
              </a>
              <a
                href="#donate-upi"
                aria-label={t.hero.ctaDonate}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0D6E6E] text-white shadow-md shadow-[#0D6E6E]/20 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#095555]"
              >
                <ArrowUpRight className="h-4.5 w-4.5" />
              </a>
            </div>

            <Link
              to="/our-work"
              className="inline-flex items-center rounded-full border border-[#0D6E6E]/25 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D2622] shadow-xs transition-colors hover:border-[#0D6E6E] hover:bg-[#E5F6EE]"
            >
              {t.hero.ctaMission}
            </Link>
          </motion.div>
        </div>

        {/* Lower 3-Column Bento Row Inspired by HopeRise (Compact spacing keeping hand clear of CTAs) */}
        <div className="mt-22 grid grid-cols-1 items-stretch gap-5 sm:mt-28 lg:mt-[154px] xl:mt-[164px] 2xl:mt-[198px] lg:grid-cols-12">
          {/* Card 1: Pastel Lime-Mint Mission & Volunteers Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.18 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#0D6E6E]/12 bg-white/80 p-5 shadow-sm backdrop-blur-xs lg:col-span-4"
          >
            <div className="flex items-center justify-between gap-2 pb-4">
              <div>
                <p className="font-display text-base font-extrabold text-[#0D2622]">
                  {t.involve.title}
                </p>
                <p className="text-xs text-[#4D625E]">{t.common.tagline}</p>
              </div>
              <Link
                to="/get-involved"
                className="shrink-0 font-display text-xs font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/40 underline-offset-4 hover:text-[#074444]"
              >
                {t.common.getInvolved}
              </Link>
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-[20px] bg-gradient-to-br from-[#DDF4E9] via-[#E8F8DC] to-[#F4F9CE] p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-display text-2xl font-extrabold text-[#0D2622] sm:text-3xl">
                    4 Pillars
                  </span>
                  <p className="text-[0.72rem] font-semibold text-[#0D6E6E] uppercase">
                    {t.common.regdLabel}
                  </p>
                </div>

                {/* Stacked community portraits */}
                <div className="flex -space-x-2.5">
                  {heroAvatars.map((img, i) => (
                    <img
                      key={i}
                      src={img.src}
                      alt={img.alt}
                      className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-xs"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#364D49]">
                {t.story.belief}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Deep Teal Center Donation Slot + Realistic Hand & Coin Animation */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.52, delay: 0.22 }}
            className="relative z-20 mt-24 flex flex-col justify-between rounded-[26px] bg-gradient-to-b from-[#0E7A7A] to-[#074646] p-6 text-white shadow-xl shadow-[#0D6E6E]/20 sm:mt-28 lg:col-span-4 lg:mt-0"
          >
            <div className="relative z-10">
              <DonationHandAnimation />

              <div className="overflow-hidden rounded-2xl border border-white/20 shadow-md">
                <img
                  src={HERO_IMAGES['meal-care'].src}
                  alt={HERO_IMAGES['meal-care'].alt}
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              </div>

              <h2 className="mt-4 font-display text-xl leading-snug font-extrabold text-white">
                {t.hero.previewTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D8EFEA]">
                {t.missions.items['hungry-relief'].tagline} &bull;{' '}
                {t.missions.items.healthcare.title} &bull;{' '}
                {t.missions.items['kidney-awareness'].title}
              </p>
            </div>

            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#donate-upi"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#052F2F] px-5 py-2.5 font-display text-xs font-bold text-white ring-1 ring-white/20 transition-all hover:bg-[#F09837] active:scale-[0.98]"
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>{t.hero.ctaDonate}</span>
              </a>

              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 font-display text-xs font-bold text-white transition-all hover:bg-white/25 active:scale-[0.98]"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>{t.hero.previewLabel}</span>
              </button>
            </div>
          </motion.div>

          {/* Card 3: Warm Amber Card + Dark Teal Compassion Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.52, delay: 0.26 }}
            className="flex flex-col gap-4 lg:col-span-4"
          >
            {/* Amber gradient highlight card */}
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#F4A23E] via-[#EA8E2B] to-[#CC721A] p-6 text-white shadow-lg shadow-[#EA8E2B]/20">
              <div className="relative z-10 sm:max-w-[240px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 font-display text-[0.7rem] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
                  <Sparkles className="h-3 w-3" />
                  <span>{t.donation.upiCardTitle}</span>
                </span>
                <p className="mt-4 font-display text-2xl leading-tight font-extrabold text-white">
                  {t.common.tagline}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                  {t.missions.items['kidney-awareness'].title} &bull;{' '}
                  {t.missions.items['social-welfare'].title}
                </p>
              </div>

              {/* Stylized circular stamp ring on right matching reference */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <a
                  href="#donate-upi"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D2622] px-4 py-2 font-display text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#0D2622]"
                >
                  <span>{t.donation.qrSectionTitle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <img
                  src={HERO_PREVIEW_CARD.image}
                  alt={HERO_PREVIEW_CARD.alt}
                  className="h-14 w-14 rounded-2xl border-2 border-white/50 object-cover shadow-md"
                />
              </div>
            </div>

            {/* Bottom Dark Pine Quote Strip */}
            <div className="flex items-center gap-3.5 rounded-[20px] bg-[#0B302C] px-5 py-4 text-white shadow-md">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#F4A23E]">
                <Smile className="h-5 w-5" />
              </span>
              <p className="text-xs leading-relaxed font-medium text-[#E5F6EE]">
                {t.donation.flyerQuote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
