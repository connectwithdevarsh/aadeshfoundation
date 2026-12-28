import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Info } from 'lucide-react';
import { STORY_IMAGES } from '../data/foundationData';
import { MISSION_ORDER } from '../data/pagesData';
import { useTranslation } from '../i18n';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { StoryCard } from '../components/cards/StoryCard';
import { ActionPillButton } from '../components/common/ActionPillButton';
import { CTASection } from '../components/common/CTASection';

export function StoriesPage() {
  const { t } = useTranslation();
  const [selectedMission, setSelectedMission] = useState<string>('all');

  const featured = t.stories.items[0];
  const featuredImg =
    STORY_IMAGES[featured.id] ?? STORY_IMAGES['sprout-philosophy-2026'];

  const filtered = t.stories.items.filter((s) =>
    selectedMission === 'all' ? true : s.relatedMissionId === selectedMission
  );

  return (
    <div>
      <PageHero
        eyebrow={t.stories.eyebrow}
        title={t.stories.title}
        subtitle={t.stories.subtitle}
        surface="mint"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.stories },
        ]}
      />

      {/* Demonstration Notice */}
      <div className="border-b border-[#0D6E6E]/10 bg-white">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-5 py-3.5 text-xs font-medium text-[#0D6E6E] sm:px-8 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
          <span>{t.stories.banner}</span>
        </div>
      </div>

      {/* Featured Story */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionReveal className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#0D6E6E]/12 bg-white shadow-md lg:grid-cols-12">
            <div className="relative min-h-[260px] overflow-hidden lg:col-span-6">
              <img
                src={featuredImg.src}
                alt={featuredImg.alt}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-[#0D6E6E] px-3.5 py-1 font-display text-xs font-bold text-[#F8C978]">
                {t.stories.featuredBadge}
              </span>
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#0D2622]/70">
                  <span className="rounded-full bg-[#E5F6EE] px-3 py-1 font-display font-bold text-[#0D6E6E]">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </span>
                  <span>{featured.label}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-[#0D6E6E] sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-[#0D2622]/80">
                  {featured.excerpt}
                </p>
              </div>
              <div className="mt-6">
                <ActionPillButton to={`/stories/${featured.id}`} variant="forest">
                  {t.stories.readFull}
                </ActionPillButton>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Filter & Story Cards */}
      <section className="py-6 sm:py-12">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.stories.eyebrow}
              title={t.stories.title}
            />
            <div className="flex flex-wrap gap-2">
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
                    layoutId="stories-filter-pill"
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
                        layoutId="stories-filter-pill"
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
              {filtered.map((story) => (
                <motion.div
                  key={story.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <StoryCard storyId={story.id} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection
        title={t.involve.title}
        description={t.involve.subtitle}
        primaryLabel={t.common.getInvolved}
        primaryTo="/get-involved"
        secondaryLabel={t.common.exploreWork}
        secondaryTo="/our-work"
      />
    </div>
  );
}
