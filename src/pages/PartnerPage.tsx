import { CheckCircle2, Mail, PhoneCall } from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import { useTranslation } from '../i18n';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { PartnershipForm } from '../components/forms/PartnershipForm';

export function PartnerPage() {
  const { t, language } = useTranslation();

  const eyebrow =
    language === 'gu'
      ? 'સહકારની રીતો'
      : language === 'hi'
        ? 'सहयोग के तरीके'
        : 'Ways to Collaborate';

  const title =
    language === 'gu'
      ? 'ભાગીદારીની તકો'
      : language === 'hi'
        ? 'साझेदारी के अवसर'
        : 'Partnership opportunities';

  return (
    <div>
      <PageHero
        eyebrow={`${t.common.partnerWithUs} · ${t.common.regdLabel}`}
        title={t.involve.title}
        subtitle={t.involve.subtitle}
        surface="forest"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.getInvolved, href: '/get-involved' },
          { label: t.common.partnerWithUs },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Partnership Opportunities */}
            <SectionReveal className="lg:sticky lg:top-24 lg:col-span-5">
              <SectionHeading eyebrow={eyebrow} title={title} />

              <div className="mt-6 space-y-4">
                {t.involve.partnerships.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-2xl border border-[#0D6E6E]/12 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-0.5 font-display text-[0.7rem] font-bold text-[#0D6E6E]">
                      {tier.audience}
                    </span>
                    <h3 className="mt-2.5 font-display text-lg font-extrabold text-[#0D6E6E]">
                      {tier.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0D2622]/78">
                      {tier.description}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[#0D2622]/75">
                      {tier.examples.map((ex) => (
                        <li key={ex} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D6E6E]" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-[#0D6E6E]/12 bg-[#E5F6EE] p-5">
                <p className="font-display text-sm font-bold text-[#0D6E6E]">
                  {t.contact.founderCardRole}
                </p>
                <p className="mt-1 text-xs text-[#0D2622]/80">
                  {t.common.founderName} · {t.common.founderPhone}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-[#0D6E6E]" />
                    <span>{t.common.callDirect}</span>
                  </a>
                  <a
                    href={`mailto:${FOUNDATION_INFO.email}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#0D6E6E]" />
                    <span>{FOUNDATION_INFO.email}</span>
                  </a>
                </div>
              </div>
            </SectionReveal>

            {/* Partnership Inquiry Form */}
            <SectionReveal delay={0.08} className="lg:col-span-7">
              <PartnershipForm />
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
