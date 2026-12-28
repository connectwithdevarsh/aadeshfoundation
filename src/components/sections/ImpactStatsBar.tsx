import { useState } from 'react';
import { HeartHandshake, ShieldCheck, Sprout, Users } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { SectionReveal, StaggerContainer, StaggerItem } from '../common/SectionReveal';

const valueIcons = [HeartHandshake, ShieldCheck, Sprout, Users];

export function ImpactStatsBar() {
  const { t } = useTranslation();
  const [selectedMetricId, setSelectedMetricId] = useState<string | null>(null);

  return (
    <section
      aria-label={t.stats.badge}
      className="bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal className="text-center">
          <p className="font-display text-lg font-extrabold tracking-tight text-[#0D2622] sm:text-2xl">
            {t.common.brandName} &middot; {t.common.regdLabel}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {t.common.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={val}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/12 bg-[#F6FAF8] px-4 py-2 text-xs font-bold text-[#425855] sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
                  <span>{val}</span>
                </div>
              );
            })}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08} className="mt-8 sm:mt-10">
          <div className="overflow-hidden rounded-[26px] bg-gradient-to-r from-[#095555] via-[#0D6E6E] to-[#138D83] px-6 py-8 text-white shadow-xl shadow-[#0D6E6E]/18 sm:px-10 sm:py-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-display text-[0.72rem] font-bold tracking-[0.12em] text-[#F5B056] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5B056]" aria-hidden="true" />
                <span>{t.stats.badge}</span>
              </span>
              <span className="text-xs font-medium text-[#D8EFEA]">
                {t.stats.subnote}
              </span>
            </div>

            <StaggerContainer className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
              {t.stats.items.map((metric, idx) => {
                const isSelected = selectedMetricId === metric.id;
                return (
                  <StaggerItem key={metric.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedMetricId((prev) =>
                          prev === metric.id ? null : metric.id
                        )
                      }
                      className={`af-card-transition h-full w-full cursor-pointer rounded-2xl border p-4 text-center active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B056] sm:p-5 ${
                        isSelected
                          ? 'border-[#F5B056]/80 bg-[#053535]/75 shadow-lg shadow-black/25 -translate-y-1'
                          : 'border-white/10 bg-white/[0.06] hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.12]'
                      }`}
                    >
                      <p className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white tabular-nums sm:text-5xl">
                        <AnimatedCounter
                          value={metric.value}
                          durationMs={1250 + idx * 140}
                        />
                      </p>
                      <p
                        className={`mt-2 font-display text-xs font-bold tracking-wide uppercase sm:text-sm ${
                          isSelected ? 'text-[#F5B056]' : 'text-[#E5F6EE]'
                        }`}
                      >
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-[0.72rem] text-[#B8DFD8]">
                        {metric.note}
                      </p>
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
