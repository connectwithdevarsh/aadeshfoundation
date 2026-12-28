import { useState } from 'react';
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
  const [selectedCard, setSelectedCard] = useState<'mission' | 'vision'>('vision');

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
            <button
              type="button"
              aria-pressed={selectedCard === 'mission'}
              onClick={() => setSelectedCard('mission')}
              className={`af-card-transition af-card-pressable group h-full w-full cursor-pointer rounded-[24px] border p-7 text-left sm:p-9 ${
                selectedCard === 'mission' ? 'af-card-active' : 'af-card-idle'
              }`}
            >
              <span
                className={`af-card-icon inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 ${
                  selectedCard === 'mission'
                    ? 'bg-white text-[#0D6E6E] shadow-sm'
                    : 'bg-[#E5F6EE] text-[#0D6E6E]'
                }`}
              >
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3
                className={`af-card-title mt-5 font-display text-2xl font-extrabold transition-colors ${
                  selectedCard === 'mission' ? 'text-white' : 'text-[#0D2622]'
                }`}
              >
                {t.missionVision.missionTitle}
              </h3>
              <p
                className={`af-card-body mt-3 text-[1rem] leading-[1.7] transition-colors ${
                  selectedCard === 'mission' ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
                }`}
              >
                {t.missionVision.missionText}
              </p>
            </button>
          </StaggerItem>

          <StaggerItem>
            <button
              type="button"
              aria-pressed={selectedCard === 'vision'}
              onClick={() => setSelectedCard('vision')}
              className={`af-card-transition af-card-pressable group h-full w-full cursor-pointer rounded-[24px] border p-7 text-left sm:p-9 ${
                selectedCard === 'vision' ? 'af-card-active' : 'af-card-idle'
              }`}
            >
              <span
                className={`af-card-icon inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 ${
                  selectedCard === 'vision'
                    ? 'bg-white text-[#0D6E6E] shadow-sm'
                    : 'bg-[#E5F6EE] text-[#0D6E6E]'
                }`}
              >
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3
                className={`af-card-title mt-5 font-display text-2xl font-extrabold transition-colors ${
                  selectedCard === 'vision' ? 'text-white' : 'text-[#0D2622]'
                }`}
              >
                {t.missionVision.visionTitle}
              </h3>
              <p
                className={`af-card-body mt-3 text-[1rem] leading-[1.7] transition-colors ${
                  selectedCard === 'vision' ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
                }`}
              >
                {t.missionVision.visionText}
              </p>
            </button>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
