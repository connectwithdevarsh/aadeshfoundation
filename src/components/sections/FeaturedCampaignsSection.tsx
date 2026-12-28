import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  HandHeart,
  Heart,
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
  const [selectedId, setSelectedId] = useState<string>(
    items[0]?.id ?? 'sample-meal-drive'
  );

  const handlePrev = () => {
    const nextStart = (startIndex - 1 + total) % total;
    setStartIndex(nextStart);
    setSelectedId(items[nextStart].id);
  };

  const handleNext = () => {
    const nextStart = (startIndex + 1) % total;
    setStartIndex(nextStart);
    setSelectedId(items[nextStart].id);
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
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
              {t.campaigns.badge}
            </span>
            <h2 className="mt-2 font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0D2622] sm:text-[2.65rem]">
              {t.campaigns.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/campaigns"
              className="mr-1 font-display text-sm font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/40 decoration-2 underline-offset-4 hover:text-[#074444]"
            >
              {t.campaigns.allLink}
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={prevLabel}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0D6E6E]/20 bg-white text-[#0D6E6E] transition-all hover:border-[#0D6E6E] hover:bg-[#E5F6EE] active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={nextLabel}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0D6E6E] text-white transition-all hover:bg-[#095555] active:scale-95"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {orderedCampaigns.map((campaign, idx) => {
              const Icon = campaignIconById[campaign.id] ?? HandHeart;
              const img =
                CAMPAIGN_IMAGES[campaign.id] ?? CAMPAIGN_IMAGES['sample-meal-drive'];
              const isSelected = selectedId === campaign.id;
              return (
                <motion.article
                  layout
                  key={campaign.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedId(campaign.id)}
                  className={`af-card-transition af-card-pressable group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border ${
                    isSelected ? 'af-card-active' : 'af-card-idle'
                  } ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                >
                  <div>
                    {/* HopeRise Inset Rounded Photo with Frosted Tag & Warm Amber Badge */}
                    <div className="relative m-3 overflow-hidden rounded-[18px]">
                      <div className="aspect-[16/11] w-full overflow-hidden">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
                      />

                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/25 px-3 py-1 font-display text-[0.72rem] font-bold text-white backdrop-blur-md">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{campaign.category}</span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`af-card-icon absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-colors duration-300 ${
                          isSelected ? 'bg-white text-[#0D6E6E]' : 'bg-[#F09837] text-white'
                        }`}
                      >
                        <Heart className="h-4 w-4 fill-current" />
                      </span>
                    </div>

                    <div className="px-6 pt-3 pb-4">
                      <h3
                        className={`af-card-title font-display text-lg font-extrabold leading-snug transition-colors duration-200 ${
                          isSelected ? 'text-white' : 'text-[#0D2622]'
                        }`}
                      >
                        {campaign.title}
                      </h3>
                      <p
                        className={`af-card-body mt-2 text-sm leading-relaxed transition-colors duration-200 ${
                          isSelected ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
                        }`}
                      >
                        {campaign.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pt-2 pb-6">
                    <div
                      className={`border-t pt-3.5 transition-colors duration-200 ${
                        isSelected ? 'border-white/15' : 'border-[#E6EFEC]'
                      }`}
                    >
                      <p
                        className={`af-card-accent font-display text-[0.7rem] font-bold tracking-wide uppercase transition-colors duration-200 ${
                          isSelected ? 'text-[#F5B056]' : 'text-[#0D6E6E]'
                        }`}
                      >
                        {campaign.statusLabel}
                      </p>
                      <p
                        className={`af-card-body mt-0.5 text-xs transition-colors duration-200 ${
                          isSelected ? 'text-[#D8EFEA]' : 'text-[#526360]'
                        }`}
                      >
                        {campaign.transparencyNote}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
                      <Link
                        to={`/campaigns/${campaign.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex min-h-[42px] items-center justify-center rounded-full border px-4 py-2.5 font-display text-xs font-bold transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                          isSelected
                            ? 'border-white/30 bg-white/15 text-white hover:bg-white/25'
                            : 'border-[#0D6E6E]/20 bg-[#F6FAF8] text-[#0D2622] hover:bg-[#E5F6EE]'
                        }`}
                      >
                        {t.common.learnMore}
                      </Link>
                      <a
                        href="#donate-upi"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex min-h-[42px] items-center justify-center rounded-full px-4 py-2.5 font-display text-xs font-bold transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                          isSelected
                            ? 'bg-white text-[#074444] shadow-sm hover:bg-[#F5B056] hover:text-white'
                            : 'bg-[#0D6E6E] text-white hover:bg-[#095555]'
                        }`}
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
          className="mt-7 flex items-center justify-center gap-2"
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
                onClick={() => {
                  setStartIndex(idx);
                  setSelectedId(camp.id);
                }}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                  active
                    ? 'w-7 bg-[#0D6E6E]'
                    : 'w-2.5 bg-[#0D6E6E]/25 hover:bg-[#0D6E6E]/55'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
