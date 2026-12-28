import { useSearchParams } from 'react-router-dom';
import { Mail, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { UPI_CONFIG } from '../config/upiConfig';
import { FOUNDATION_INFO } from '../data/foundationData';
import { useTranslation } from '../i18n';
import type { FaqCategory, FaqItem } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { UpiDonationWidget } from '../components/donation/UpiDonationWidget';

export function DonatePage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialCampaign = searchParams.get('campaign') ?? undefined;

  const donationFaqs: FaqItem[] = t.faq.items
    .filter((f) => f.id.startsWith('dn-') || f.id.startsWith('af-'))
    .map((f) => ({
      id: f.id,
      category: f.category as FaqCategory,
      question: f.question,
      answer: f.answer,
    }));

  return (
    <div>
      <PageHero
        eyebrow={t.donation.eyebrow}
        title={t.donation.headline}
        subtitle={t.donation.subtitle}
        surface="forest"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.donateNow },
        ]}
      />

      {/* Interactive Official UPI Donation Hub */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <UpiDonationWidget initialCause={initialCampaign} />
        </div>
      </section>

      {/* Instructions & Direct Verification Contact */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <SectionReveal className="rounded-[26px] border border-[#0D6E6E]/12 bg-white p-7 sm:p-9 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F6EE] text-[#0D6E6E]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {t.donation.instructionsTitle}
                </h2>
              </div>

              <ol className="mt-5 space-y-3">
                {t.donation.instructionsSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#0D2622]/82"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D6E6E] font-display text-xs font-bold text-[#F8C978]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </SectionReveal>

            <SectionReveal
              delay={0.08}
              className="flex flex-col justify-between rounded-[26px] border border-[#0D6E6E]/12 bg-[#E5F6EE] p-7 sm:p-9 lg:col-span-5"
            >
              <div>
                <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
                  {t.common.brandName} · {t.common.regdLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {t.common.founderName}
                </h3>
                <p className="mt-1 text-sm text-[#0D2622]/80">
                  {t.donation.upiIdLabel}: <strong className="font-mono">{UPI_CONFIG.upiId}</strong>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#0D2622]/80">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D6E6E] px-5 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#095555]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.common.chatWhatsapp} ({t.common.founderPhone})</span>
                </a>
                <a
                  href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D6E6E]/25 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#F6FAF8]"
                >
                  <PhoneCall className="h-4 w-4 text-[#0D6E6E]" />
                  <span>{t.common.repName}: {t.common.repPhone}</span>
                </a>
                <a
                  href={`mailto:${FOUNDATION_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-white px-5 py-2.5 font-display text-xs font-bold text-[#0D6E6E]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#0D6E6E]" />
                  <span>{FOUNDATION_INFO.email}</span>
                </a>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Donation FAQs */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8">
          <SectionHeading
            eyebrow={t.faq.eyebrow}
            title={t.faq.title}
            align="center"
          />
          <div className="mt-8">
            <FAQAccordion items={donationFaqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
