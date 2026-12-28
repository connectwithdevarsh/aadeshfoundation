import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, ShieldAlert, Stethoscope, Utensils } from 'lucide-react';
import { MISSION_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import type { MissionArea } from '../../types/foundation';
import { ActionPillButton } from '../common/ActionPillButton';
import { SectionReveal, StaggerContainer, StaggerItem } from '../common/SectionReveal';

const PILLARS: { id: MissionArea['id']; Icon: typeof Utensils; featured?: boolean }[] = [
  { id: 'hungry-relief', Icon: Utensils },
  { id: 'healthcare', Icon: Stethoscope, featured: true },
  { id: 'social-welfare', Icon: HeartPulse },
  { id: 'kidney-awareness', Icon: ShieldAlert },
];

export function MissionAreasSection() {
  const { t } = useTranslation();

  return (
    <section id="causes" className="hoperise-soft-wash py-16 sm:py-22">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Centered Header matching HopeRise 4-Card Row */}
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
            {t.missions.sectionEyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-[2rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0D2622] sm:text-[2.65rem]">
            {t.missions.sectionTitle}
          </h2>
          <p className="mt-3.5 text-[0.98rem] leading-relaxed text-[#4D625E]">
            {t.missions.sectionSub}
          </p>
        </SectionReveal>

        {/* 4-Card Editorial Row with Featured Teal Centerpiece */}
        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ id, Icon, featured }) => {
            const m = t.missions.items[id];
            const media = MISSION_IMAGES[id];

            return (
              <StaggerItem key={id}>
                <Link
                  to={`/our-work/${id}`}
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    featured
                      ? 'border-[#0D6E6E] bg-gradient-to-b from-[#0D7575] to-[#084D4D] text-white shadow-lg shadow-[#0D6E6E]/22'
                      : 'border-[#0D6E6E]/12 bg-white text-[#0D2622] shadow-sm hover:border-[#0D6E6E]/35 hover:shadow-[#0D6E6E]/10'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="relative mb-5 w-full overflow-hidden rounded-2xl">
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                        featured
                          ? 'bg-white text-[#0D6E6E] shadow-sm'
                          : 'bg-[#E5F6EE] text-[#0D6E6E] group-hover:bg-[#0D6E6E] group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <h3
                      className={`mt-4 font-display text-xl font-extrabold tracking-[-0.02em] ${
                        featured ? 'text-white' : 'text-[#0D2622]'
                      }`}
                    >
                      {m.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        featured ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
                      }`}
                    >
                      {m.description}
                    </p>
                  </div>

                  <div
                    className={`mt-6 inline-flex items-center justify-center gap-1.5 font-display text-xs font-bold ${
                      featured ? 'text-[#F5B056]' : 'text-[#0D6E6E]'
                    }`}
                  >
                    <span>{t.common.learnMore}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Kidney Awareness Preventive Strip */}
        <SectionReveal delay={0.08} className="mt-8">
          <div className="rounded-[24px] border border-[#0D6E6E]/14 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-[0.7rem] font-bold tracking-wider text-[#0D6E6E] uppercase">
                  {t.missions.items['kidney-awareness'].badge}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-[#0D2622]">
                  {t.missions.items['kidney-awareness'].title} &mdash;{' '}
                  {t.missions.items['kidney-awareness'].tagline}
                </h3>
              </div>
              <span className="text-xs text-[#526360]">
                {t.missions.medicalDisclaimer}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {t.missions.items['kidney-awareness'].kidneyHighlights.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-xl border border-[#0D6E6E]/10 bg-[#F6FAF8] p-3.5"
                >
                  <p className="font-display text-xs font-bold text-[#0D6E6E]">
                    {pt.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#4D625E]">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <div className="mt-9 text-center">
          <ActionPillButton to="/our-work" variant="forest">
            {t.common.exploreWork}
          </ActionPillButton>
        </div>
      </div>
    </section>
  );
}
