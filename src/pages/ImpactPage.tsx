import { useState } from 'react';
import { FileText, Info, ShieldCheck } from 'lucide-react';
import { IMPACT_GALLERY_MEDIA } from '../data/foundationData';
import { MISSION_ORDER } from '../data/pagesData';
import { useTranslation } from '../i18n';
import type { GalleryImage } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/common/SectionReveal';
import { ImpactStatCard } from '../components/cards/ImpactStatCard';
import { StoryCard } from '../components/cards/StoryCard';
import { ImageGallery } from '../components/common/ImageGallery';
import { CTASection } from '../components/common/CTASection';

export function ImpactPage() {
  const { t, language } = useTranslation();
  const [selectedMetricId, setSelectedMetricId] = useState<string>(
    t.stats.items[0]?.id ?? 'families'
  );

  const galleryImages: GalleryImage[] = IMPACT_GALLERY_MEDIA.map((item, idx) => ({
    id: item.id,
    src: item.src,
    alt: item.alt,
    caption: t.gallery.captions[idx] ?? item.alt,
  }));

  const overviewEyebrow =
    language === 'gu'
      ? 'પ્રભાવ રૂપરેખા'
      : language === 'hi'
        ? 'प्रभाव रूपरेखा'
        : 'Impact Overview';

  return (
    <div>
      <PageHero
        eyebrow={t.impact.eyebrow}
        title={t.impact.title}
        subtitle={t.impact.subtitle}
        surface="mint"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.ourImpact },
        ]}
      />

      {/* Transparency Notice */}
      <div className="border-b border-[#0D6E6E]/10 bg-[#E5F6EE]">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-5 py-3.5 text-xs font-medium text-[#0D6E6E] sm:px-8 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
          <span>{t.impact.banner}</span>
        </div>
      </div>

      {/* Impact Metric Cards */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={overviewEyebrow}
            title={t.stats.badge}
            subtitle={t.stats.subnote}
          />
          <StaggerContainer className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.stats.items.map((metric) => (
              <StaggerItem key={metric.id}>
                <ImpactStatCard
                  label={metric.label}
                  value={metric.value}
                  note={metric.note}
                  isActive={selectedMetricId === metric.id}
                  onSelect={() => setSelectedMetricId(metric.id)}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Mission-wise Intended Impact */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.missions.sectionEyebrow}
            title={t.missions.sectionTitle}
          />
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MISSION_ORDER.map((id, idx) => {
              const area = t.missions.items[id];
              return (
                <SectionReveal
                  key={id}
                  delay={idx * 0.05}
                  className="rounded-[24px] border border-[#0D6E6E]/12 bg-white p-7 shadow-xs"
                >
                  <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                    {area.title} · {area.badge}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#0D2622]/80">
                    {area.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[#0D2622]/75">
                    {area.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D6E6E]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Stories Preview */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.stories.eyebrow}
            title={t.stories.title}
            subtitle={t.stories.subtitle}
          />
          <StaggerContainer className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.stories.items.slice(0, 3).map((story) => (
              <StaggerItem key={story.id}>
                <StoryCard storyId={story.id} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.title}
            subtitle={t.gallery.subtitle}
          />
          <div className="mt-8">
            <ImageGallery images={galleryImages} columns={3} />
          </div>
        </div>
      </section>

      {/* Reports & Transparency Statement */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SectionReveal className="rounded-[26px] border border-[#0D6E6E]/12 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-9">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F6EE] text-[#0D6E6E]">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#0D6E6E]">
                    {t.impact.reportsTitle}
                  </h2>
                  <p className="text-xs text-[#0D2622]/70">{t.common.regdLabel}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#0D2622]/80">
                {t.impact.reportsDesc}
              </p>
            </SectionReveal>

            <SectionReveal
              delay={0.08}
              className="rounded-[26px] border border-[#0D6E6E]/12 bg-[#0D6E6E] p-7 text-white sm:p-9"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#F8C978]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">
                  {t.impact.transparencyTitle}
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#E5F6EE]/88">
                {t.impact.transparencyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F8C978]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>
        </div>
      </section>

      <CTASection
        title={t.involve.title}
        description={t.involve.subtitle}
        primaryLabel={t.common.volunteerWithUs}
        primaryTo="/volunteer"
        secondaryLabel={t.common.donateNow}
        secondaryTo="/donate"
      />
    </div>
  );
}
