import { useTranslation } from '../../i18n';

interface ImpactStatCardProps {
  label: string;
  value: string;
  note: string;
}

export function ImpactStatCard({ label, value, note }: ImpactStatCardProps) {
  const { t } = useTranslation();

  return (
    <div className="rounded-[22px] border border-[#12552A]/12 bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <span className="inline-block rounded-full bg-[#E8FFF4] px-3 py-0.5 font-display text-[0.68rem] font-bold tracking-wider text-[#12552A] uppercase">
        {t.common.sampleTag}
      </span>
      <p className="mt-3 font-display text-xs font-semibold tracking-wide text-[#202522]/72 uppercase">
        {label}
      </p>
      <p className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#12552A]">
        {value}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#202522]/68">
        {note}
      </p>
    </div>
  );
}
