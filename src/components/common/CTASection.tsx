import { ActionPillButton } from './ActionPillButton';
import { SectionReveal } from './SectionReveal';
import { useTranslation } from '../../i18n';

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  surface?: 'mint' | 'forest';
}

export function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  surface = 'mint',
}: CTASectionProps) {
  const { t } = useTranslation();
  const isForest = surface === 'forest';
  const resolvedEyebrow = eyebrow ?? t.common.launchBadge;

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionReveal
          className={`rounded-[28px] border px-6 py-12 text-center sm:px-12 sm:py-16 ${
            isForest
              ? 'border-[#074444] bg-gradient-to-br from-[#0D6E6E] to-[#074444] text-white'
              : 'border-[#0D6E6E]/12 bg-gradient-to-br from-[#E7F7EE] via-[#F2FBF6] to-[#FDF5E7] text-[#0D2622]'
          }`}
        >
          <span
            className={`inline-block font-display text-xs font-bold tracking-[0.2em] uppercase ${
              isForest ? 'text-[#F09837]' : 'text-[#0D6E6E]'
            }`}
          >
            {resolvedEyebrow}
          </span>
          <h2
            className={`mx-auto mt-3 max-w-2xl font-display text-[2rem] leading-[1.1] font-extrabold tracking-[-0.025em] sm:text-[2.6rem] ${
              isForest ? 'text-white' : 'text-[#0D2622]'
            }`}
          >
            {title}
          </h2>
          <p
            className={`mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed ${
              isForest ? 'text-[#DDF2EE]' : 'text-[#4D625E]'
            }`}
          >
            {description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <ActionPillButton
              to={primaryTo}
              variant={isForest ? 'lime' : 'forest'}
            >
              {primaryLabel}
            </ActionPillButton>

            {secondaryLabel && secondaryTo && (
              <ActionPillButton
                to={secondaryTo}
                variant={isForest ? 'outline-light' : 'charcoal'}
              >
                {secondaryLabel}
              </ActionPillButton>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
