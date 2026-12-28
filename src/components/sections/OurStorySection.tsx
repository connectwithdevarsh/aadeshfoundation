import { HeartHandshake, Sprout, Users } from 'lucide-react';
import {
  HERO_IMAGES,
  STORY_MEDIA,
  WHY_US_MEDIA,
} from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { ActionPillButton } from '../common/ActionPillButton';
import { SectionReveal } from '../common/SectionReveal';

interface OurStorySectionProps {
  onOpenFullStory?: () => void;
}

export function OurStorySection({ onOpenFullStory }: OurStorySectionProps) {
  const { t } = useTranslation();
  const ribbonText = `${t.common.brandName} ✦ ${t.common.tagline} ✦ ${t.common.regdLabel} ✦ `;

  return (
    <section id="our-work" className="hoperise-soft-wash overflow-hidden pb-16 sm:pb-22">
      {/* Crossed Diagonal Ribbons Transition (HopeRise Signature) */}
      <div
        aria-hidden="true"
        className="relative -mx-4 mb-12 overflow-hidden py-7 select-none sm:mb-16"
      >
        {/* Dark Teal Ribbon tilted slightly */}
        <div className="rotate-[1.6deg] bg-[#074444] py-2.5 text-xs font-bold tracking-wider text-white/95 uppercase shadow-sm">
          <div className="animate-hoperise-marquee whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="mx-3 font-display">
                {ribbonText}
              </span>
            ))}
          </div>
        </div>

        {/* Warm Amber Ribbon crossing opposite */}
        <div className="-mt-6 -rotate-[1.6deg] bg-gradient-to-r from-[#F09837] via-[#F4A646] to-[#E58A28] py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-md">
          <div className="animate-hoperise-marquee-reverse whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="mx-3 font-display">
                {ribbonText}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Centered Section Header */}
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
            {t.story.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-[2rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0D2622] sm:text-[2.65rem]">
            {t.story.headlineLine1}
            <br />
            {t.story.headlineLine2}
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-[#4D625E]">
            {t.story.p1}
          </p>
        </SectionReveal>

        {/* HopeRise 3-Column Bento Mosaic */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Column 1: Top info card + Bottom community photo */}
          <SectionReveal className="flex flex-col gap-5 lg:col-span-4">
            <div className="flex-1 rounded-[24px] border border-[#0D6E6E]/12 bg-gradient-to-b from-[#E5F6EE]/80 to-white p-6 shadow-xs">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0D6E6E] text-white shadow-xs">
                <Sprout className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-extrabold text-[#0D2622]">
                {t.common.regdLabel} &middot; {t.common.founderLine}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4D625E]">
                {t.story.p2}
              </p>
            </div>

            <div className="group overflow-hidden rounded-[24px] border border-[#0D6E6E]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                src={STORY_MEDIA.image}
                alt={STORY_MEDIA.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </SectionReveal>

          {/* Column 2: Community Mosaic Card */}
          <SectionReveal delay={0.06} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#0D6E6E]/12 bg-gradient-to-b from-[#D7F0E4] via-[#EDF9EE] to-white p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-2.5">
                <img
                  src={HERO_IMAGES['meal-care'].src}
                  alt={HERO_IMAGES['meal-care'].alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <img
                  src={HERO_IMAGES['health-support'].src}
                  alt={HERO_IMAGES['health-support'].alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <img
                  src={HERO_IMAGES['community-aid'].src}
                  alt={HERO_IMAGES['community-aid'].alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <img
                  src={WHY_US_MEDIA.image}
                  alt={WHY_US_MEDIA.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>

              <div className="mt-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0D6E6E] text-white">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold text-[#0D2622]">
                  {t.common.tagline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D625E]">
                  “{t.story.belief}”
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Column 3: Top photo + Bottom pillars highlight card */}
          <SectionReveal delay={0.12} className="flex flex-col gap-5 lg:col-span-4">
            <div className="group overflow-hidden rounded-[24px] border border-[#0D6E6E]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                src={HERO_IMAGES['care-kits'].src}
                alt={HERO_IMAGES['care-kits'].alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#0D6E6E]/12 bg-gradient-to-b from-[#E5F6EE] to-white p-6 shadow-xs">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0D6E6E] text-white">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0D2622]">
                  {t.story.beliefAttr}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4D625E]">
                  {t.story.p3}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {t.common.values.map((val) => (
                  <span
                    key={val}
                    className="rounded-full border border-[#0D6E6E]/18 bg-white px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Centered Action Buttons matching Reference */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ActionPillButton to="/about" variant="forest">
            {t.common.ourFullStory}
          </ActionPillButton>
          {onOpenFullStory && (
            <button
              type="button"
              onClick={onOpenFullStory}
              className="cursor-pointer font-display text-sm font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/45 decoration-2 underline-offset-4 hover:text-[#074444]"
            >
              {t.story.ctaRoadmap}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
