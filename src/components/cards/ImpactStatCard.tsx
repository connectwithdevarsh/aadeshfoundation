import { useTranslation } from '../../i18n';
import { AnimatedCounter } from '../common/AnimatedCounter';

interface ImpactStatCardProps {
  label: string;
  value: string;
  note: string;
}

export function ImpactStatCard({ label, value, note }: ImpactStatCardProps) {
  const { t } = useTranslation();

  return (
    <div className="rounded-[22px] border border-[#0D6E6E]/12 bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-0.5 font-display text-[0.68rem] font-bold tracking-wider text-[#0D6E6E] uppercase">
        {t.common.sampleTag}
      </span>
      <p className="mt-3 font-display text-xs font-semibold tracking-wide text-[#526360] uppercase">
        {label}
      </p>
      <p className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[#0D6E6E] tabular-nums">
        <AnimatedCounter value={value} durationMs={1300} />
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#4D625E]">
        {note}
      </p>
    </div>
  );
}
