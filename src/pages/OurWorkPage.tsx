import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { MISSION_ORDER } from '../data/pagesData';
import { useTranslation } from '../i18n';
import type { MissionArea } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { MissionCard } from '../components/cards/MissionCard';
import { CTASection } from '../components/common/CTASection';
import { ActionPillButton } from '../components/common/ActionPillButton';

export function OurWorkPage() {
  const { t } = useTranslation();
  const [activePillar, setActivePillar] = useState<MissionArea['id']>('healthcare');
  const kidney = t.missions.items['kidney-awareness'];

  return (
    <div>
      <PageHero
        eyebrow={`${t.nav.ourWork} · ${t.missions.proposedBadge}`}
        title={t.missions.sectionTitle}
        subtitle={t.missions.sectionSub}
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.ourWork },
        ]}
        actions={
          <>
            <ActionPillButton to="/volunteer" variant="forest">
              {t.common.volunteerWithUs}
            </ActionPillButton>
            <ActionPillButton to="/campaigns" variant="charcoal">
              {t.common.viewAllCampaigns}
            </ActionPillButton>
          </>
        }
      />

      {/* Quick Pillar Jump Strip */}
      <div className="border-b border-[#0D6E6E]/10 bg-white">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <span className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
            {t.missions.sectionEyebrow}:
          </span>
          <div className="flex flex-wrap gap-2">
            {MISSION_ORDER.map((id) => {
              const active = activePillar === id;
              return (
                <Link
                  key={id}
                  to={`/our-work/${id}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActivePillar(id);
                  }}
                  onFocus={() => setActivePillar(id)}
                  onClick={() => setActivePillar(id)}
                  className={`af-card-transition inline-flex min-h-[38px] items-center rounded-full border px-3.5 py-1.5 font-display text-xs font-bold active:scale-[0.98] ${
                    active ? 'af-chip-active' : 'af-chip-idle'
                  }`}
                >
                  {t.missions.items[id].title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Asymmetric Editorial Bento Grid */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.missions.sectionEyebrow}
              title={t.missions.sectionTitle}
              subtitle={t.missions.sectionSub}
            />
            <span className="inline-block self-start rounded-full border border-[#0D6E6E]/15 bg-[#E5F6EE] px-3.5 py-1.5 font-display text-xs font-bold text-[#0D6E6E]">
              {t.missions.proposedBadge}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-7">
              <MissionCard
                missionId="hungry-relief"
                isActive={activePillar === 'hungry-relief'}
                onActivate={() => setActivePillar('hungry-relief')}
              />
            </SectionReveal>
            <SectionReveal delay={0.05} className="lg:col-span-5">
              <MissionCard
                missionId="social-welfare"
                variant="mint"
                isActive={activePillar === 'social-welfare'}
                onActivate={() => setActivePillar('social-welfare')}
              />
            </SectionReveal>
            <SectionReveal delay={0.08} className="lg:col-span-5">
              <MissionCard
                missionId="healthcare"
                isActive={activePillar === 'healthcare'}
                onActivate={() => setActivePillar('healthcare')}
              />
            </SectionReveal>
            <SectionReveal delay={0.12} className="lg:col-span-7">
              <MissionCard
                missionId="kidney-awareness"
                isActive={activePillar === 'kidney-awareness'}
                onActivate={() => setActivePillar('kidney-awareness')}
              />
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Kidney Health Educational Spotlight */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <SectionReveal className="rounded-[28px] border border-[#0D6E6E]/12 bg-[#E5F6EE] p-6 sm:p-11">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
                  <ShieldAlert className="h-4 w-4 text-[#0D6E6E]" />
                  <span>{kidney.badge}</span>
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0D6E6E] sm:text-3xl">
                  {kidney.title} — {kidney.tagline}
                </h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-[#0D2622]/80">
                  {kidney.description}
                </p>
              </div>
              <ActionPillButton to="/our-work/kidney-awareness" variant="forest">
                {t.common.learnMore}
              </ActionPillButton>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kidney.kidneyHighlights.map((pt, idx) => (
                <SectionReveal
                  key={pt.title}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-[#0D6E6E]/10 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <p className="font-display text-sm font-extrabold text-[#0D6E6E]">
                    {pt.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#0D2622]/78">
                    {pt.detail}
                  </p>
                </SectionReveal>
              ))}
            </div>

            <p className="mt-5 text-xs text-[#0D2622]/68">
              {t.missions.medicalDisclaimer}
            </p>
          </SectionReveal>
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
