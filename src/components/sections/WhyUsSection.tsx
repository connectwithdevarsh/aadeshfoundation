import { useState } from 'react';
import { HeartHandshake, ShieldCheck, Sprout } from 'lucide-react';
import { WHY_US_MEDIA } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../common/SectionReveal';

const pillarStyles = [
  { Icon: HeartHandshake, offset: 'lg:ml-8' },
  { Icon: ShieldCheck, offset: 'lg:mr-10' },
  { Icon: Sprout, offset: 'lg:ml-14' },
];

export function WhyUsSection() {
  const { t } = useTranslation();
  const [activePillarId, setActivePillarId] = useState<string>(
    t.whyUs.pillars[1]?.id ?? t.whyUs.pillars[0]?.id ?? 'transparent-intent'
  );

  return (
    <section id="why-us" className="py-6 sm:py-10">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal className="rounded-[28px] border border-[#0D6E6E]/12 bg-gradient-to-br from-[#EDF8F3] via-[#F6FBF8] to-[#FDF6EA] p-6 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left heading + community photo */}
            <div className="flex flex-col justify-between gap-7 lg:col-span-5">
              <div>
                <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
                  {t.whyUs.eyebrow}
                </span>
                <h2 className="mt-3 font-display text-[1.9rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0D2622] sm:text-[2.5rem]">
                  {t.whyUs.headlineLine1}
                  <br />
                  {t.whyUs.headlineLine2}
                </h2>
                <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-[#4D625E]">
                  {t.whyUs.subtitle}
                </p>
              </div>

              <div className="group overflow-hidden rounded-2xl border border-white bg-white shadow-md sm:max-w-[300px]">
                <img
                  src={WHY_US_MEDIA.image}
                  alt={WHY_US_MEDIA.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Right staggered interactive commitment cards */}
            <StaggerContainer className="flex flex-col gap-4 lg:col-span-7">
              {t.whyUs.pillars.map((pillar, idx) => {
                const style = pillarStyles[idx] ?? pillarStyles[0];
                const Icon = style.Icon;
                const isActive = activePillarId === pillar.id;
                return (
                  <StaggerItem key={pillar.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`af-card-transition af-card-pressable group w-full cursor-pointer rounded-2xl border p-5 text-left sm:p-6 ${
                        isActive ? 'af-card-active' : 'af-card-idle'
                      } ${style.offset}`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`af-card-icon inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 ${
                            isActive
                              ? 'bg-white text-[#0D6E6E] shadow-sm'
                              : 'bg-[#E5F6EE] text-[#0D6E6E] shadow-xs'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3
                            className={`af-card-title font-display text-lg font-bold tracking-[-0.01em] transition-colors duration-200 ${
                              isActive ? 'text-white' : 'text-[#0D2622]'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                          <p
                            className={`af-card-body mt-1.5 text-[0.93rem] leading-relaxed transition-colors duration-200 ${
                              isActive ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
                            }`}
                          >
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
