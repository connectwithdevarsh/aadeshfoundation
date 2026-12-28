import { HeartHandshake, ShieldCheck, Sprout } from 'lucide-react';
import { WHY_US_MEDIA } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../common/SectionReveal';

const pillarStyles = [
  { Icon: HeartHandshake, tone: 'bg-[#E5F6EE] text-[#0D2622] border-[#0D6E6E]/12', offset: 'lg:ml-8' },
  { Icon: ShieldCheck, tone: 'bg-[#FFF3E3] text-[#0D2622] border-[#F09837]/25', offset: 'lg:mr-10' },
  { Icon: Sprout, tone: 'bg-white text-[#0D2622] border-[#0D6E6E]/12', offset: 'lg:ml-14' },
];

export function WhyUsSection() {
  const { t } = useTranslation();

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

            {/* Right staggered commitment cards */}
            <StaggerContainer className="flex flex-col gap-4 lg:col-span-7">
              {t.whyUs.pillars.map((pillar, idx) => {
                const style = pillarStyles[idx] ?? pillarStyles[0];
                const Icon = style.Icon;
                return (
                  <StaggerItem key={pillar.id}>
                    <div
                      className={`group rounded-2xl border p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6 ${style.tone} ${style.offset}`}
                    >
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0D6E6E] shadow-xs transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-[#0D2622]">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-[0.93rem] leading-relaxed text-[#4D625E]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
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
