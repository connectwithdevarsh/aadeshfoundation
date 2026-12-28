import { useTranslation } from '../../i18n';
import type { FaqCategory, FaqItem } from '../../types/foundation';
import { ActionPillButton } from '../common/ActionPillButton';
import { FAQAccordion } from '../common/FAQAccordion';
import { SectionReveal } from '../common/SectionReveal';

export function HomepageFaqSection() {
  const { t } = useTranslation();

  const previewItems: FaqItem[] = t.faq.items.slice(0, 5).map((item) => ({
    id: item.id,
    category: item.category as FaqCategory,
    question: item.question,
    answer: item.answer,
  }));

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <SectionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
              {t.faq.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.5rem]">
              {t.faq.title}
            </h2>
          </div>
          <ActionPillButton to="/faq" variant="forest">
            {t.faq.viewAllFaq}
          </ActionPillButton>
        </SectionReveal>

        <div className="mt-8">
          <FAQAccordion items={previewItems} defaultOpenId={previewItems[0]?.id} />
        </div>
      </div>
    </section>
  );
}
