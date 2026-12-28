import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { INVOLVE_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { SectionReveal } from '../common/SectionReveal';

const routeByOptionId: Record<string, string> = {
  volunteer: '/volunteer',
  partner: '/partner',
  support: '/get-involved',
};

export function HelpAnotherWaySection() {
  const { t } = useTranslation();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0AB51A]" aria-hidden="true" />
            <span>{t.involve.eyebrow}</span>
          </span>
          <h2 className="mt-3 font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.7rem]">
            {t.involve.title}
          </h2>
          <p className="mt-3.5 text-[1rem] leading-relaxed text-[#202522]/76">
            {t.involve.subtitle}
          </p>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.involve.cards.map((option, idx) => {
            const media =
              INVOLVE_IMAGES[option.id as keyof typeof INVOLVE_IMAGES] ??
              INVOLVE_IMAGES.volunteer;
            return (
              <SectionReveal key={option.id} delay={idx * 0.06}>
                <Link
                  to={routeByOptionId[option.id] ?? '/get-involved'}
                  className="group relative block h-[370px] w-full overflow-hidden rounded-[24px] bg-[#12552A] text-left shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#12552A]/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12552A] md:h-[380px] lg:h-[430px]"
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102618]/92 via-[#102618]/25 to-black/15"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/20 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-[#E2F72F] group-hover:bg-[#E2F72F] group-hover:text-[#202522]"
                  >
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                    <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-white lg:text-2xl">
                      {option.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-snug text-white/85">
                      {option.subtitle}
                    </p>
                  </div>
                </Link>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
