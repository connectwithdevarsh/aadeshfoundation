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
              ? 'border-[#12552A] bg-[#12552A] text-white'
              : 'border-[#12552A]/12 bg-[#E8FFF4] text-[#12552A]'
          }`}
        >
          <span
            className={`inline-block font-display text-xs font-bold tracking-[0.2em] uppercase ${
              isForest ? 'text-[#E2F72F]' : 'text-[#0A7E16]'
            }`}
          >
            {resolvedEyebrow}
          </span>
          <h2
            className={`mx-auto mt-3 max-w-2xl font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] sm:text-[2.65rem] ${
              isForest ? 'text-white' : 'text-[#12552A]'
            }`}
          >
            {title}
          </h2>
          <p
            className={`mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed ${
              isForest ? 'text-[#E8FFF4]/85' : 'text-[#202522]/80'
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
