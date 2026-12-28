import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, ShieldAlert, Stethoscope, Utensils } from 'lucide-react';
import { MISSION_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { SectionReveal } from '../common/SectionReveal';

export function MissionAreasSection() {
  const { t } = useTranslation();
  const hungry = t.missions.items['hungry-relief'];
  const social = t.missions.items['social-welfare'];
  const healthcare = t.missions.items.healthcare;
  const kidney = t.missions.items['kidney-awareness'];

  return (
    <section id="causes" className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionReveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0AB51A]" aria-hidden="true" />
              <span>{t.missions.sectionEyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.7rem]">
              {t.missions.sectionTitle}
            </h2>
          </div>
          <p className="max-w-md text-[0.98rem] leading-relaxed text-[#202522]/76">
            {t.missions.sectionSub}
          </p>
        </SectionReveal>

        {/* Editorial asymmetric 12-column grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Hunger Relief — wide horizontal split feature */}
          <SectionReveal className="lg:col-span-7">
            <article className="group grid h-full grid-cols-1 overflow-hidden rounded-[26px] border border-[#12552A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12552A]/10 sm:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8FFF4] px-3 py-1 font-display text-xs font-bold text-[#12552A]">
                    <Utensils className="h-3.5 w-3.5 text-[#0AB51A]" />
                    <span>{hungry.badge}</span>
                  </span>
                  <h3 className="mt-4 font-display text-[1.6rem] font-extrabold tracking-[-0.02em] text-[#12552A]">
                    {hungry.title}
                  </h3>
                  <p className="mt-2.5 text-[0.96rem] leading-relaxed text-[#202522]/78">
                    {hungry.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#202522]/75">
                    {hungry.details.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0AB51A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to="/our-work/hungry-relief"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 transition-colors hover:text-[#0AB51A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12552A]"
                  >
                    <span>{t.common.learnMore}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[240px] overflow-hidden sm:col-span-6">
                <img
                  src={MISSION_IMAGES['hungry-relief'].src}
                  alt={MISSION_IMAGES['hungry-relief'].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>
          </SectionReveal>

          {/* Card 2: Social Welfare — crisp Mint editorial card */}
          <SectionReveal delay={0.06} className="lg:col-span-5">
            <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#12552A]/12 bg-[#E8FFF4] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12552A]/10">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={MISSION_IMAGES['social-welfare'].src}
                  alt={MISSION_IMAGES['social-welfare'].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-display text-xs font-bold text-[#12552A]">
                    <HeartPulse className="h-3.5 w-3.5 text-[#0AB51A]" />
                    <span>{social.badge}</span>
                  </span>
                  <h3 className="mt-3.5 font-display text-[1.5rem] font-extrabold tracking-[-0.02em] text-[#12552A]">
                    {social.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[#202522]/80">
                    {social.description}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    to="/our-work/social-welfare"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] underline decoration-[#12552A]/40 decoration-2 underline-offset-4 transition-colors hover:text-[#0AB51A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12552A]"
                  >
                    <span>{t.common.learnMore}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          </SectionReveal>

          {/* Card 3: Healthcare — clean white vertical card */}
          <SectionReveal delay={0.08} className="lg:col-span-5">
            <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#12552A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12552A]/10">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={MISSION_IMAGES.healthcare.src}
                  alt={MISSION_IMAGES.healthcare.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F5EE] px-3 py-1 font-display text-xs font-bold text-[#12552A]">
                    <Stethoscope className="h-3.5 w-3.5 text-[#0AB51A]" />
                    <span>{healthcare.badge}</span>
                  </span>
                  <h3 className="mt-3.5 font-display text-[1.5rem] font-extrabold tracking-[-0.02em] text-[#12552A]">
                    {healthcare.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[#202522]/78">
                    {healthcare.description}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    to="/our-work/healthcare"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 transition-colors hover:text-[#0AB51A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12552A]"
                  >
                    <span>{t.common.learnMore}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          </SectionReveal>

          {/* Card 4: Kidney Awareness — deep Forest Green spotlight card */}
          <SectionReveal delay={0.12} className="lg:col-span-7">
            <article className="group grid h-full grid-cols-1 overflow-hidden rounded-[26px] bg-[#12552A] text-white shadow-lg shadow-[#12552A]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-display text-xs font-bold text-[#E2F72F]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>{kidney.badge}</span>
                  </span>
                  <h3 className="mt-4 font-display text-[1.65rem] font-extrabold tracking-[-0.02em] text-white">
                    {kidney.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#E8FFF4]/88">
                    {kidney.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {kidney.kidneyHighlights.map((pt) => (
                      <div
                        key={pt.title}
                        className="rounded-xl border border-white/14 bg-white/8 p-2.5"
                      >
                        <p className="font-display text-xs font-bold text-[#E2F72F]">
                          {pt.title}
                        </p>
                        <p className="mt-0.5 text-[0.76rem] leading-snug text-white/80">
                          {pt.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <Link
                    to="/our-work/kidney-awareness"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#E2F72F] underline decoration-[#E2F72F]/55 decoration-2 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2F72F]"
                  >
                    <span>{t.common.learnMore}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <span className="text-[0.7rem] text-white/65">
                    {t.missions.medicalDisclaimer}
                  </span>
                </div>
              </div>

              <div className="relative min-h-[240px] overflow-hidden sm:col-span-5">
                <img
                  src={MISSION_IMAGES['kidney-awareness'].src}
                  alt={MISSION_IMAGES['kidney-awareness'].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
