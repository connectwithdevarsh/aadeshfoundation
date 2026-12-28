import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  HandHeart,
  HeartPulse,
  Utensils,
} from 'lucide-react';
import { CAMPAIGN_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { SectionReveal } from '../common/SectionReveal';

const campaignIconById: Record<string, typeof Utensils> = {
  'sample-meal-drive': Utensils,
  'sample-health-camp': HeartPulse,
  'sample-kidney-screening': Droplets,
  'sample-welfare-kits': HandHeart,
};

export function FeaturedCampaignsSection() {
  const { t, language } = useTranslation();
  const [startIndex, setStartIndex] = useState(0);
  const items = t.campaigns.items;
  const total = items.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const orderedCampaigns = [
    items[startIndex % total],
    items[(startIndex + 1) % total],
    items[(startIndex + 2) % total],
  ];

  const prevLabel =
    language === 'gu'
      ? 'અગાઉનું અભિયાન જુઓ'
      : language === 'hi'
        ? 'पिछला अभियान देखें'
        : 'Show previous campaign';
  const nextLabel =
    language === 'gu'
      ? 'આગળનું અભિયાન જુઓ'
      : language === 'hi'
        ? 'अगला अभियान देखें'
        : 'Show next campaign';

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#12552A]/15 bg-[#E8FFF4] px-3 py-1 text-xs font-bold tracking-wide text-[#12552A]">
              <span>{t.campaigns.badge}</span>
            </div>
            <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.65rem]">
              {t.campaigns.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/campaigns"
              className="mr-1 font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 hover:text-[#0A7E16]"
            >
              {t.campaigns.allLink}
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={prevLabel}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#12552A]/20 bg-white text-[#12552A] transition-all hover:border-[#12552A] hover:bg-[#E8FFF4] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12552A]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={nextLabel}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#12552A] text-white transition-all hover:bg-[#0AB51A] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12552A]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </SectionReveal>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {orderedCampaigns.map((campaign, idx) => {
              const Icon = campaignIconById[campaign.id] ?? HandHeart;
              const img =
                CAMPAIGN_IMAGES[campaign.id] ?? CAMPAIGN_IMAGES['sample-meal-drive'];
              return (
                <motion.article
                  layout
                  key={campaign.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className={`group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#12552A]/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-[#12552A]/10 ${
                    idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/11] w-full overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12552A]/85 via-transparent to-black/10"
                      />

                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E2F72F] text-[#202522] shadow-xs"
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <span className="font-display text-2xl font-extrabold tracking-[-0.02em] text-white drop-shadow-xs">
                          {campaign.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pb-4">
                      <h3 className="font-display text-lg font-bold leading-snug text-[#12552A]">
                        {campaign.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#202522]/78">
                        {campaign.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pt-2 pb-6">
                    <div className="rounded-xl border border-[#12552A]/10 bg-[#F6F5EE] px-3.5 py-2.5">
                      <p className="font-display text-[0.72rem] font-bold tracking-wide text-[#12552A] uppercase">
                        {campaign.statusLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-[#202522]/68">
                        {campaign.transparencyNote}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <Link
                        to={`/campaigns/${campaign.id}`}
                        className="inline-flex items-center justify-center rounded-full border border-[#12552A]/20 bg-[#E8FFF4]/70 px-4 py-2.5 font-display text-xs font-bold text-[#12552A] transition-colors hover:bg-[#E8FFF4]"
                      >
                        {t.common.learnMore}
                      </Link>
                      <a
                        href="#donate-upi"
                        className="inline-flex items-center justify-center rounded-full bg-[#12552A] px-4 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#0AB51A]"
                      >
                        {t.common.donateNow}
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={t.campaigns.title}
        >
          {items.map((camp, idx) => {
            const active = idx === startIndex;
            return (
              <button
                key={camp.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={camp.title}
                onClick={() => setStartIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                  active
                    ? 'w-7 bg-[#12552A]'
                    : 'w-2 bg-[#12552A]/25 hover:bg-[#12552A]/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
