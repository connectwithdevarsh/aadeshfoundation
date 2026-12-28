import { Compass, Eye, Sprout } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { ActionPillButton } from '../common/ActionPillButton';
import { SectionReveal } from '../common/SectionReveal';

export function MissionVisionSection() {
  const { t } = useTranslation();

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
                <Sprout className="h-3.5 w-3.5 text-[#0AB51A]" aria-hidden="true" />
                <span>{t.missionVision.eyebrow}</span>
              </span>
              <h2 className="mt-2 font-display text-[1.9rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.35rem]">
                {t.missionVision.title}
              </h2>
            </div>
            <ActionPillButton to="/about" variant="forest">
              {t.common.ourFullStory}
            </ActionPillButton>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-[26px] border border-[#12552A]/12 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8FFF4] text-[#0A7E16]">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#12552A]">
                {t.missionVision.missionTitle}
              </h3>
              <p className="mt-3 text-[1rem] leading-[1.7] text-[#202522]/82">
                {t.missionVision.missionText}
              </p>
            </article>

            <article className="rounded-[26px] border border-[#12552A]/12 bg-[#12552A] p-7 text-white shadow-md sm:p-9">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#E2F72F]">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                {t.missionVision.visionTitle}
              </h3>
              <p className="mt-3 text-[1rem] leading-[1.7] text-[#E8FFF4]/88">
                {t.missionVision.visionText}
              </p>
            </article>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
