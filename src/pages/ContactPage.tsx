import { Mail, MapPin, MessageCircle, PhoneCall, Share2 } from 'lucide-react';
import { FOUNDATION_INFO, SOCIAL_PLACEHOLDERS } from '../data/foundationData';
import { useTranslation } from '../i18n';
import type { FaqCategory, FaqItem } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { ContactForm } from '../components/forms/ContactForm';
import { FAQAccordion } from '../components/common/FAQAccordion';

export function ContactPage() {
  const { t } = useTranslation();

  const contactFaqs: FaqItem[] = t.faq.items.slice(0, 4).map((item) => ({
    id: item.id,
    category: item.category as FaqCategory,
    question: item.question,
    answer: item.answer,
  }));

  return (
    <div>
      <PageHero
        eyebrow={`${t.contact.eyebrow} · ${t.common.regdLabel}`}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.contact },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Verified Contact Cards */}
            <div className="space-y-5 lg:col-span-5">
              {/* Founder Contact Card */}
              <SectionReveal className="rounded-[26px] border border-[#12552A]/12 bg-[#E8FFF4] p-7">
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#0A7E16] uppercase">
                  {t.contact.founderCardRole}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12552A]">
                  {t.common.founderName}
                </h2>
                <p className="mt-1 font-display text-lg font-bold text-[#202522]">
                  {t.common.founderPhone}
                </p>
                <a
                  href={`mailto:${FOUNDATION_INFO.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#12552A] underline decoration-[#0AB51A]/50 underline-offset-4 hover:text-[#0A7E16]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0AB51A]" />
                  <span>{FOUNDATION_INFO.email}</span>
                </a>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12552A] px-5 py-3 font-display text-sm font-bold text-white hover:bg-[#0AB51A]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>{t.common.callDirect}: {t.common.founderPhone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}?text=${encodeURIComponent(
                      `Hello ${t.common.brandName} (${t.common.regdLabel}), I would like to connect.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#12552A]/25 bg-white px-5 py-3 font-display text-sm font-bold text-[#12552A] hover:bg-[#F6F5EE]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0AB51A]" />
                    <span>{t.common.chatWhatsapp}</span>
                  </a>
                </div>
              </SectionReveal>

              {/* Representative Card */}
              <SectionReveal
                delay={0.04}
                className="rounded-[24px] border border-[#12552A]/12 bg-white p-6"
              >
                <p className="font-display text-xs font-bold tracking-wider text-[#0A7E16] uppercase">
                  {t.contact.repCardRole}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#12552A]">
                  {t.common.repName}
                </h3>
                <a
                  href={`tel:${FOUNDATION_INFO.phoneRaw}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#12552A] hover:text-[#0AB51A]"
                >
                  <PhoneCall className="h-4 w-4 text-[#0AB51A]" />
                  <span>{t.common.repPhone}</span>
                </a>
              </SectionReveal>

              {/* Honest Location & Map Placeholder */}
              <SectionReveal
                delay={0.08}
                className="rounded-[24px] border border-[#12552A]/12 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0AB51A]" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#12552A]">
                      {t.contact.addressTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#202522]/75">
                      {t.contact.addressDesc}
                    </p>
                  </div>
                </div>
              </SectionReveal>

              {/* Social Media Placeholder */}
              <SectionReveal
                delay={0.12}
                className="rounded-[24px] border border-[#12552A]/12 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <Share2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0AB51A]" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#12552A]">
                      {t.contact.socialTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#202522]/75">
                      {t.contact.socialDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {SOCIAL_PLACEHOLDERS.map((item) => (
                    <span
                      key={item.label}
                      className="rounded-full border border-[#12552A]/18 bg-[#F6F5EE] px-3 py-1 text-xs font-semibold text-[#12552A]"
                    >
                      {item.label} ({t.common.launchBadge.split('·')[0].trim()})
                    </span>
                  ))}
                </div>
              </SectionReveal>
            </div>

            {/* Right Contact Form */}
            <SectionReveal delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Short FAQ */}
      <section className="py-8 sm:py-14">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.faq.eyebrow}
            title={t.faq.title}
            align="center"
          />
          <div className="mt-8">
            <FAQAccordion items={contactFaqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
