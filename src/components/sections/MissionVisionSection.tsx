import { Compass, Eye, Sprout } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { ActionPillButton } from '../common/ActionPillButton';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../common/SectionReveal';

export function MissionVisionSection() {
  const { t } = useTranslation();

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
                <Sprout className="h-3.5 w-3.5 text-[#F09837]" aria-hidden="true" />
                <span>{t.missionVision.eyebrow}</span>
              </span>
              <h2 className="mt-2 font-display text-[1.9rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0D2622] sm:text-[2.35rem]">
                {t.missionVision.title}
              </h2>
            </div>
            <ActionPillButton to="/about" variant="forest">
              {t.common.ourFullStory}
            </ActionPillButton>
          </div>
        </SectionReveal>

        <StaggerContainer className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <StaggerItem>
            <article className="group h-full rounded-[24px] border border-[#0D6E6E]/12 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0D6E6E]/8 sm:p-9">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F6EE] text-[#0D6E6E] transition-transform duration-300 group-hover:scale-105">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#0D2622]">
                {t.missionVision.missionTitle}
              </h3>
              <p className="mt-3 text-[1rem] leading-[1.7] text-[#4D625E]">
                {t.missionVision.missionText}
              </p>
            </article>
          </StaggerItem>

          <StaggerItem>
            <article className="group h-full rounded-[24px] bg-gradient-to-br from-[#0D6E6E] to-[#074444] p-7 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0D6E6E]/20 sm:p-9">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#F5B056] transition-transform duration-300 group-hover:scale-105">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                {t.missionVision.visionTitle}
              </h3>
              <p className="mt-3 text-[1rem] leading-[1.7] text-[#D8EFEA]">
                {t.missionVision.visionText}
              </p>
            </article>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
