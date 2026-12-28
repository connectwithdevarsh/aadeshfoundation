import { HeartHandshake, ShieldCheck, Sprout } from 'lucide-react';
import { WHY_US_MEDIA } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { SectionReveal } from '../common/SectionReveal';

const pillarStyles = [
  { Icon: HeartHandshake, tone: 'bg-[#E8FFF4] text-[#12552A] border-[#12552A]/12', offset: 'lg:ml-8' },
  { Icon: ShieldCheck, tone: 'bg-[#EBF9A6] text-[#202522] border-[#12552A]/12', offset: 'lg:mr-10' },
  { Icon: Sprout, tone: 'bg-[#F8EAE2] text-[#202522] border-[#12552A]/10', offset: 'lg:ml-14' },
];

export function WhyUsSection() {
  const { t } = useTranslation();

  return (
    <section id="why-us" className="py-6 sm:py-10">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionReveal className="rounded-[28px] border border-[#12552A]/10 bg-[#ECE9DA]/75 p-7 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left heading + community unity photo */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#12552A] uppercase">
                  {t.whyUs.eyebrow}
                </span>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.5rem]">
                  {t.whyUs.headlineLine1}
                  <br />
                  {t.whyUs.headlineLine2}
                </h2>
                <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-[#202522]/78">
                  {t.whyUs.subtitle}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/70 bg-white shadow-md sm:max-w-[300px]">
                <img
                  src={WHY_US_MEDIA.image}
                  alt={WHY_US_MEDIA.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            {/* Right staggered commitment cards */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              {t.whyUs.pillars.map((pillar, idx) => {
                const style = pillarStyles[idx] ?? pillarStyles[0];
                const Icon = style.Icon;
                return (
                  <div
                    key={pillar.id}
                    className={`rounded-2xl border p-5 shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:p-6 ${style.tone} ${style.offset}`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#12552A] shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-[#12552A]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-[0.93rem] leading-relaxed text-[#202522]/80">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
