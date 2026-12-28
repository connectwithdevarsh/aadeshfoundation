import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, Sparkles } from 'lucide-react';
import {
  IMPACT_GALLERY_MEDIA,
  MISSION_IMAGES,
} from '../data/foundationData';
import { CAMPAIGN_MISSION_MAP, MISSION_ORDER } from '../data/pagesData';
import { useTranslation } from '../i18n';
import type { GalleryImage, MissionArea } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { ActionPillButton } from '../components/common/ActionPillButton';
import { SectionHeading } from '../components/common/SectionHeading';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/common/SectionReveal';
import { ImageGallery } from '../components/common/ImageGallery';
import { CampaignCard } from '../components/cards/CampaignCard';
import { CTASection } from '../components/common/CTASection';

export function MissionDetailPage() {
  const { missionId } = useParams();
  const { t } = useTranslation();

  const isValidMission =
    missionId && MISSION_ORDER.includes(missionId as MissionArea['id']);

  if (!isValidMission) {
    return (
      <div className="mx-auto max-w-[900px] px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#0D6E6E]">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-[#0D2622]/75">{t.missions.sectionSub}</p>
        <div className="mt-6 flex justify-center">
          <ActionPillButton to="/our-work" variant="forest">
            {t.missions.allMissionAreas}
          </ActionPillButton>
        </div>
      </div>
    );
  }

  const typedId = missionId as MissionArea['id'];
  const mission = t.missions.items[typedId];
  const img = MISSION_IMAGES[typedId];
  const relatedCampaigns = t.campaigns.items.filter(
    (c) => CAMPAIGN_MISSION_MAP[c.id] === typedId
  );

  const gallery: GalleryImage[] = [
    {
      id: `${typedId}-primary`,
      src: img.src,
      alt: img.alt,
      caption: mission.tagline,
    },
    ...IMPACT_GALLERY_MEDIA.slice(0, 2).map((item, idx) => ({
      id: `${typedId}-extra-${item.id}`,
      src: item.src,
      alt: item.alt,
      caption: t.gallery.captions[idx] ?? item.alt,
    })),
  ];

  const kidneyHighlights =
    typedId === 'kidney-awareness'
      ? t.missions.items['kidney-awareness'].kidneyHighlights
      : undefined;

  return (
    <div>
      <PageHero
        eyebrow={`${t.nav.ourWork} · ${t.missions.proposedBadge}`}
        title={mission.title}
        subtitle={mission.heroSubtitle}
        surface={typedId === 'kidney-awareness' ? 'forest' : 'bright-green'}
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.ourWork, href: '/our-work' },
          { label: mission.title },
        ]}
        image={img.src}
        imageAlt={img.alt}
        imageCaption={mission.tagline}
        actions={
          <>
            <ActionPillButton
              to={`/volunteer?area=${encodeURIComponent(typedId)}`}
              variant={typedId === 'kidney-awareness' ? 'lime' : 'forest'}
            >
              {t.missions.volunteerFor} {mission.title}
            </ActionPillButton>
            <ActionPillButton to="/donate" variant="outline-light">
              {t.common.donateNow}
            </ActionPillButton>
          </>
        }
      />

      {/* Pre-launch clarity notice */}
      <div className="border-b border-[#0D6E6E]/10 bg-[#E5F6EE]/70">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-5 py-3.5 text-xs font-medium text-[#0D6E6E] sm:px-8 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
          <span>{t.missions.proposedBadge} · {t.common.regdLabel}</span>
        </div>
      </div>

      {/* Introduction & Aims */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <SectionReveal className="lg:col-span-6">
              <SectionHeading
                eyebrow={mission.badge}
                title={mission.tagline}
              />
              <p className="mt-5 text-[1.03rem] leading-[1.75] text-[#0D2622]/82">
                {mission.intro}
              </p>

              <div className="mt-6 rounded-2xl border border-[#0D6E6E]/12 bg-white p-6">
                <h3 className="font-display text-base font-extrabold text-[#0D6E6E]">
                  {t.missions.aimsHeading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {mission.aims.map((aim) => (
                    <li
                      key={aim}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0D2622]/82"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D6E6E]" />
                      <span>{aim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>

            {/* Right: Proposed Activities & Community Support Concepts */}
            <SectionReveal delay={0.08} className="lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-[#0D6E6E]">
                {t.missions.activitiesHeading}
              </h2>
              <StaggerContainer className="mt-5 space-y-4">
                {mission.proposedActivities.map((act) => (
                  <StaggerItem key={act.title}>
                    <div className="rounded-2xl border border-[#0D6E6E]/12 bg-[#F6FAF8] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm">
                      <h3 className="font-display text-base font-bold text-[#0D6E6E]">
                        {act.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0D2622]/78">
                        {act.summary}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Ways to contribute */}
              <div className="mt-6 rounded-2xl border border-[#0D6E6E]/12 bg-[#E5F6EE] p-6">
                <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-[#0D6E6E]">
                  <Sparkles className="h-4 w-4 text-[#0D6E6E]" />
                  <span>{t.missions.waysHeading}</span>
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#0D2622]/82">
                  {mission.waysToContribute.map((way) => (
                    <li key={way} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D6E6E]" />
                      <span>{way}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          </div>

          {kidneyHighlights && (
            <SectionReveal className="mt-12 rounded-[24px] border border-[#0D6E6E]/12 bg-[#0D6E6E] p-6 text-white sm:p-8">
              <h3 className="font-display text-xl font-extrabold text-[#F8C978]">
                {mission.title} — {mission.tagline}
              </h3>
              <StaggerContainer className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {kidneyHighlights.map((pt) => (
                  <StaggerItem key={pt.title}>
                    <div className="h-full rounded-xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/15">
                      <p className="font-display text-sm font-bold text-[#F8C978]">
                        {pt.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/85">
                        {pt.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
              <p className="mt-4 text-xs text-white/70">
                {t.missions.medicalDisclaimer}
              </p>
            </SectionReveal>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.missions.galleryEyebrow}
            title={mission.title}
          />
          <div className="mt-7">
            <ImageGallery images={gallery} columns={3} />
          </div>
        </div>
      </section>

      {/* Related Sample Campaigns */}
      {relatedCampaigns.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <SectionHeading
              eyebrow={t.missions.relatedCampaignsEyebrow}
              title={t.missions.relatedCampaignsTitle}
            />
            <StaggerContainer className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCampaigns.map((c) => (
                <StaggerItem key={c.id}>
                  <CampaignCard campaignId={c.id} />
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="mt-10">
              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#0D6E6E] hover:text-[#074444]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t.missions.allMissionAreas}</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTASection
        title={t.involve.title}
        description={t.involve.subtitle}
        primaryLabel={t.common.volunteerWithUs}
        primaryTo={`/volunteer?area=${encodeURIComponent(typedId)}`}
        secondaryLabel={t.common.donateNow}
        secondaryTo="/donate"
      />
    </div>
  );
}
