import { useTranslation } from '../../i18n';
import { AnimatedCounter } from '../common/AnimatedCounter';

interface ImpactStatCardProps {
  label: string;
  value: string;
  note: string;
  isActive?: boolean;
  onSelect?: () => void;
}

export function ImpactStatCard({
  label,
  value,
  note,
  isActive = false,
  onSelect,
}: ImpactStatCardProps) {
  const { t } = useTranslation();

  const content = (
    <>
      <span
        className={`af-card-badge inline-block rounded-full border border-transparent px-3 py-0.5 font-display text-[0.68rem] font-bold tracking-wider uppercase transition-colors duration-200 ${
          isActive
            ? 'bg-white/15 text-[#F5B056]'
            : 'bg-[#E5F6EE] text-[#0D6E6E]'
        }`}
      >
        {t.common.sampleTag}
      </span>
      <p
        className={`af-card-body mt-3 font-display text-xs font-semibold tracking-wide uppercase transition-colors duration-200 ${
          isActive ? 'text-[#D8EFEA]' : 'text-[#526360]'
        }`}
      >
        {label}
      </p>
      <p
        className={`af-card-title mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] tabular-nums transition-colors duration-200 ${
          isActive ? 'text-white' : 'text-[#0D6E6E]'
        }`}
      >
        <AnimatedCounter value={value} durationMs={1300} />
      </p>
      <p
        className={`af-card-body mt-1.5 text-xs leading-relaxed transition-colors duration-200 ${
          isActive ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
        }`}
      >
        {note}
      </p>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        aria-pressed={isActive}
        onClick={onSelect}
        className={`af-card-transition af-card-pressable h-full w-full cursor-pointer rounded-[22px] border p-6 text-center ${
          isActive ? 'af-card-active' : 'af-card-idle'
        }`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`af-card-transition h-full rounded-[22px] border p-6 text-center ${
        isActive ? 'af-card-active' : 'af-card-idle'
      }`}
    >
      {content}
    </div>
  );
}
