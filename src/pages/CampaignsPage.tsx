import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { CAMPAIGN_IMAGES } from '../data/foundationData';
import { CAMPAIGN_MISSION_MAP, MISSION_ORDER } from '../data/pagesData';
import { useTranslation } from '../i18n';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { CampaignCard } from '../components/cards/CampaignCard';
import { ActionPillButton } from '../components/common/ActionPillButton';
import { CTASection } from '../components/common/CTASection';

export function CampaignsPage() {
  const { t } = useTranslation();
  const [selectedMission, setSelectedMission] = useState<string>('all');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(
    null
  );

  const featured = t.campaigns.items[0];
  const featuredImg =
    CAMPAIGN_IMAGES[featured.id] ?? CAMPAIGN_IMAGES['sample-meal-drive'];

  const filtered =
    selectedMission === 'all'
      ? t.campaigns.items
      : t.campaigns.items.filter(
          (c) => CAMPAIGN_MISSION_MAP[c.id] === selectedMission
        );

  return (
    <div>
      <PageHero
        eyebrow={t.campaigns.badge}
        title={t.campaigns.title}
        subtitle={t.campaigns.bannerNote}
        surface="forest"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.campaigns },
        ]}
        actions={
          <>
            <ActionPillButton to="/get-involved" variant="lime">
              {t.common.getInvolved}
            </ActionPillButton>
            <ActionPillButton to="/donate" variant="outline-light">
              {t.common.donateNow}
            </ActionPillButton>
          </>
        }
      />

      {/* Transparency Banner */}
      <div className="border-b border-[#0D6E6E]/10 bg-[#E5F6EE]">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-4 py-3.5 text-xs font-medium text-[#0D6E6E] sm:px-8 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
          <span>{t.campaigns.bannerNote}</span>
        </div>
      </div>

      {/* Featured Sample Campaign */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <SectionReveal className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#0D6E6E]/12 bg-white shadow-md lg:grid-cols-12">
            <div className="relative min-h-[250px] overflow-hidden lg:col-span-6">
              <img
                src={featuredImg.src}
                alt={featuredImg.alt}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-[#F09837] px-3.5 py-1 font-display text-xs font-bold text-white">
                {t.campaigns.featuredBadge}
              </span>
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                  {featured.category}
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-[#0D6E6E] sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-[#0D2622]/80">
                  {featured.description}
                </p>
                <div className="mt-5 rounded-xl border border-[#0D6E6E]/10 bg-[#F6FAF8] p-4 text-xs text-[#0D2622]/75">
                  <p className="font-display font-bold text-[#0D6E6E] uppercase">
                    {featured.statusLabel}
                  </p>
                  <p className="mt-1">{featured.transparencyNote}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <ActionPillButton to={`/campaigns/${featured.id}`} variant="forest">
                  {t.campaigns.exploreBtn}
                </ActionPillButton>
                <Link
                  to={`/donate?campaign=${encodeURIComponent(featured.title)}`}
                  className="inline-flex items-center rounded-full border border-[#0D6E6E]/20 bg-[#E5F6EE] px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#095555] hover:text-white"
                >
                  {t.campaigns.donateBtn}
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="py-8 sm:py-14">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.campaigns.badge}
              title={t.campaigns.title}
            />

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t.campaigns.title}
            >
              <button
                type="button"
                onClick={() => setSelectedMission('all')}
                aria-pressed={selectedMission === 'all'}
                className={`af-card-transition relative min-h-[40px] cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                  selectedMission === 'all'
                    ? 'border-[#0D6E6E] text-white'
                    : 'af-chip-idle'
                }`}
              >
                {selectedMission === 'all' && (
                  <motion.span
                    layoutId="campaigns-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="af-chip-active absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{t.campaigns.filterAll}</span>
              </button>
              {MISSION_ORDER.map((mId) => {
                const active = selectedMission === mId;
                return (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => setSelectedMission(mId)}
                    aria-pressed={active}
                    className={`af-card-transition relative min-h-[40px] cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                      active
                        ? 'border-[#0D6E6E] text-white'
                        : 'af-chip-idle'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="campaigns-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="af-chip-active absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{t.missions.items[mId].title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((campaign) => (
                <motion.div
                  key={campaign.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <CampaignCard
                    campaignId={campaign.id}
                    isActive={selectedCampaignId === campaign.id}
                    onSelect={() =>
                      setSelectedCampaignId((prev) =>
                        prev === campaign.id ? null : campaign.id
                      )
                    }
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection
        title={t.involve.title}
        description={t.involve.subtitle}
        primaryLabel={t.common.volunteerWithUs}
        primaryTo="/volunteer"
        secondaryLabel={t.common.partnerWithUs}
        secondaryTo="/partner"
      />
    </div>
  );
}
