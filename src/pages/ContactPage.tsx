import { ArrowUpRight, Mail, MapPin, MessageCircle, PhoneCall, Share2 } from 'lucide-react';
import developerLogoSrc from '../assets/developer-logo.svg';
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
              <SectionReveal className="rounded-[26px] border border-[#0D6E6E]/12 bg-[#E5F6EE] p-7">
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#0D6E6E] uppercase">
                  {t.contact.founderCardRole}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {t.common.founderName}
                </h2>
                <p className="mt-1 font-display text-lg font-bold text-[#0D2622]">
                  {t.common.founderPhone}
                </p>
                <a
                  href={`mailto:${FOUNDATION_INFO.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#0D6E6E] underline decoration-[#0D6E6E]/50 underline-offset-4 hover:text-[#0D6E6E]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
                  <span>{FOUNDATION_INFO.email}</span>
                </a>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D6E6E] px-5 py-3 font-display text-sm font-bold text-white hover:bg-[#095555]"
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
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D6E6E]/25 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#F6FAF8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0D6E6E]" />
                    <span>{t.common.chatWhatsapp}</span>
                  </a>
                </div>
              </SectionReveal>

              {/* Representative Card */}
              <SectionReveal
                delay={0.04}
                className="rounded-[24px] border border-[#0D6E6E]/12 bg-white p-6"
              >
                <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
                  {t.contact.repCardRole}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#0D6E6E]">
                  {t.common.repName}
                </h3>
                <a
                  href={`tel:${FOUNDATION_INFO.phoneRaw}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#0D6E6E] hover:text-[#074444]"
                >
                  <PhoneCall className="h-4 w-4 text-[#0D6E6E]" />
                  <span>{t.common.repPhone}</span>
                </a>
              </SectionReveal>

              {/* Honest Location & Map Placeholder */}
              <SectionReveal
                delay={0.08}
                className="rounded-[24px] border border-[#0D6E6E]/12 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D6E6E]" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0D6E6E]">
                      {t.contact.addressTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#0D2622]/75">
                      {t.contact.addressDesc}
                    </p>
                  </div>
                </div>
              </SectionReveal>

              {/* Social Media Placeholder */}
              <SectionReveal
                delay={0.12}
                className="rounded-[24px] border border-[#0D6E6E]/12 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <Share2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D6E6E]" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0D6E6E]">
                      {t.contact.socialTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#0D2622]/75">
                      {t.contact.socialDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {SOCIAL_PLACEHOLDERS.map((item) => (
                    <span
                      key={item.label}
                      className="rounded-full border border-[#0D6E6E]/18 bg-[#F6FAF8] px-3 py-1 text-xs font-semibold text-[#0D6E6E]"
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

      {/* Connect with Developer */}
      <section
        aria-label="Connect with Developer"
        className="border-t border-[#0D6E6E]/10 bg-[#F6FAF8]/70 py-8 sm:py-10"
      >
        <div className="mx-auto flex max-w-[1220px] justify-center px-5 sm:px-8">
          <SectionReveal>
            <a
              href="https://devarshsathiya.is-a.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="af-card-transition af-card-idle af-card-pressable group inline-flex min-h-[48px] max-w-full items-center gap-3.5 rounded-full border px-5 py-2.5 sm:px-6 sm:py-3"
            >
              <img
                src={developerLogoSrc}
                alt="Developer logo"
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="af-card-title font-display text-sm font-bold tracking-[-0.01em] text-[#0D2622] transition-colors sm:text-[0.95rem]">
                Connect with Developer
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="af-card-accent h-4 w-4 shrink-0 text-[#0D6E6E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
