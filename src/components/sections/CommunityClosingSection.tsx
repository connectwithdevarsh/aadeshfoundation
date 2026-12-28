import { motion } from 'framer-motion';
import { CLOSING_MEDIA } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { ActionPillButton } from '../common/ActionPillButton';
import { SectionReveal } from '../common/SectionReveal';

export function CommunityClosingSection() {
  const { t } = useTranslation();

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal className="overflow-hidden rounded-[28px] border border-[#12552A]/12 bg-[#E8FFF4] pt-12 sm:pt-16">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-10">
            <h2 className="font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.85rem]">
              {t.closing.headlineLine1}
              <br />
              {t.closing.headlineLine2}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-[#202522]/82 sm:text-[1.06rem]">
              {t.closing.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <ActionPillButton to="/get-involved" variant="forest">
                {t.closing.ctaPrimary}
              </ActionPillButton>
              <ActionPillButton to="/impact" variant="charcoal">
                {t.closing.ctaSecondary}
              </ActionPillButton>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-4xl px-4 sm:px-10">
            <div className="overflow-hidden rounded-t-[24px] border-x border-t border-[#12552A]/10 bg-white shadow-lg">
              <motion.img
                initial={{ scale: 1.04 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                src={CLOSING_MEDIA.image}
                alt={CLOSING_MEDIA.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/8.5] w-full object-cover object-center"
              />
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
