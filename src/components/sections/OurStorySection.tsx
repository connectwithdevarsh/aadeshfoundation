import { STORY_MEDIA } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { ActionPillButton } from '../common/ActionPillButton';
import { SectionReveal } from '../common/SectionReveal';

interface OurStorySectionProps {
  onOpenFullStory?: () => void;
}

export function OurStorySection({ onOpenFullStory }: OurStorySectionProps) {
  const { t } = useTranslation();

  return (
    <section id="our-work" className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Community Photograph with Verified Guiding Belief */}
          <SectionReveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[26px] border border-[#12552A]/10 bg-[#12552A] shadow-xl shadow-[#12552A]/10">
              <div className="relative aspect-[4/3.2] w-full sm:aspect-[4/3.5]">
                <img
                  src={STORY_MEDIA.image}
                  alt={STORY_MEDIA.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#12552A]/85 via-[#12552A]/15 to-transparent sm:block"
                />
              </div>
              <blockquote className="bg-[#12552A] p-5 text-white sm:absolute sm:inset-x-6 sm:bottom-6 sm:rounded-2xl sm:border sm:border-white/20 sm:bg-[#202522]/78 sm:backdrop-blur-md">
                <p className="text-sm leading-relaxed font-medium text-white/95 sm:text-[0.95rem]">
                  “{t.story.belief}”
                </p>
                <footer className="mt-2.5 text-xs font-semibold tracking-wide text-[#E8FFF4]/85">
                  — {t.story.beliefAttr}
                </footer>
              </blockquote>
            </div>
          </SectionReveal>

          {/* Right Editorial Copy */}
          <SectionReveal delay={0.08} className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0AB51A]" aria-hidden="true" />
              <span>{t.story.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[2.05rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.65rem] lg:text-[2.95rem]">
              {t.story.headlineLine1}
              <br />
              {t.story.headlineLine2}
            </h2>

            <div className="mt-6 space-y-4 text-[1.02rem] leading-[1.7] text-[#202522]/82">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
              <p>{t.story.p3}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {t.common.values.map((val) => (
                <span
                  key={val}
                  className="rounded-full border border-[#12552A]/15 bg-[#E8FFF4] px-3.5 py-1.5 font-display text-xs font-bold tracking-wide text-[#12552A]"
                >
                  {val}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ActionPillButton to="/about" variant="forest">
                {t.common.ourFullStory}
              </ActionPillButton>
              {onOpenFullStory && (
                <button
                  type="button"
                  onClick={onOpenFullStory}
                  className="cursor-pointer font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 hover:text-[#0AB51A]"
                >
                  {t.story.ctaRoadmap}
                </button>
              )}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
