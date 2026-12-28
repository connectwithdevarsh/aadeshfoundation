import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n';
import { StaggerContainer, StaggerItem } from '../common/SectionReveal';

export function ImpactStatsBar() {
  const { t } = useTranslation();

  return (
    <section
      aria-label={t.stats.badge}
      className="relative z-20 -mt-14 px-4 sm:-mt-16 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.52, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1060px] overflow-hidden rounded-[22px] border border-[#12552A]/12 bg-[#F6F5EE] shadow-[0_18px_48px_rgba(18,85,42,0.12)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#12552A]/10 bg-[#E8FFF4]/65 px-5 py-2.5 sm:px-8">
          <span className="inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.12em] text-[#12552A] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0AB51A]" aria-hidden="true" />
            <span>{t.stats.badge}</span>
          </span>
          <span className="text-xs font-medium text-[#202522]/75">
            {t.stats.subnote}
          </span>
        </div>

        <StaggerContainer className="grid grid-cols-1 gap-px bg-[#12552A]/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.stats.items.map((metric) => (
            <StaggerItem
              key={metric.id}
              className="bg-[#F6F5EE] px-5 py-4 text-center sm:px-6 sm:py-6"
            >
              <p className="text-xs font-semibold tracking-wide text-[#202522]/75 uppercase">
                {metric.label}
              </p>
              <p className="mt-1.5 font-display text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#12552A] sm:mt-2 sm:text-[1.45rem]">
                {metric.value}
              </p>
              <p className="mt-1 text-[0.78rem] leading-snug text-[#202522]/68">
                {metric.note}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </motion.div>
    </section>
  );
}
