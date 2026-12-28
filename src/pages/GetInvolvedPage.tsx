import { Link } from 'react-router-dom';
import { ArrowRight, Handshake, HeartHandshake, Users } from 'lucide-react';
import { useTranslation } from '../i18n';
import type { FaqCategory, FaqItem } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { ActionPillButton } from '../components/common/ActionPillButton';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { CTASection } from '../components/common/CTASection';

const roleMissionId: Record<string, string> = {
  'food-drive': 'hungry-relief',
  'health-camp': 'healthcare',
  'kidney-awareness': 'kidney-awareness',
  'community-support': 'social-welfare',
};

export function GetInvolvedPage() {
  const { t, language } = useTranslation();

  const involvedFaqs: FaqItem[] = t.faq.items.slice(3, 8).map((item) => ({
    id: item.id,
    category: item.category as FaqCategory,
    question: item.question,
    answer: item.answer,
  }));

  const volunteerSectionTitle =
    language === 'gu'
      ? 'સ્વયંસેવક બનવાની તકો'
      : language === 'hi'
        ? 'स्वयंसेवक बनने के अवसर'
        : 'Volunteer Opportunities';

  const partnerSectionTitle =
    language === 'gu'
      ? 'સહકાર અને ભાગીદારીની તકો'
      : language === 'hi'
        ? 'साझेदारी के अवसर'
        : 'Partnership Opportunities';

  return (
    <div>
      <PageHero
        eyebrow={`${t.nav.getInvolved} · ${t.common.launchBadge}`}
        title={t.involve.title}
        subtitle={t.involve.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.getInvolved },
        ]}
        actions={
          <>
            <ActionPillButton to="/volunteer" variant="forest">
              {t.common.volunteerWithUs}
            </ActionPillButton>
            <ActionPillButton to="/partner" variant="outline-light">
              {t.common.partnerWithUs}
            </ActionPillButton>
          </>
        }
      />

      {/* How Your Support Helps (3 Steps) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.involve.howEyebrow}
            title={t.involve.howTitle}
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.involve.howSteps.map((step) => (
              <SectionReveal
                key={step.num}
                className="rounded-[24px] border border-[#12552A]/12 bg-white p-7 text-center shadow-xs"
              >
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#12552A] font-display text-lg font-extrabold text-[#E2F72F]">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-[#12552A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#202522]/78">
                  {step.desc}
                </p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-6 sm:py-12">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t.common.volunteerWithUs}
              title={volunteerSectionTitle}
            />
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 hover:text-[#0AB51A]"
            >
              <span>{t.forms.volunteerTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {t.involve.roles.map((role, idx) => {
              const targetMission = roleMissionId[role.id] ?? 'hungry-relief';
              return (
                <SectionReveal
                  key={role.id}
                  delay={idx * 0.05}
                  className="flex flex-col justify-between rounded-[22px] border border-[#12552A]/12 bg-white p-6 shadow-xs transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8FFF4] text-[#0A7E16]">
                      <Users className="h-5 w-5" />
                    </span>
                    <span className="mt-3 block font-display text-xs font-bold tracking-wider text-[#0A7E16] uppercase">
                      {role.missionArea}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-[#12552A]">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#202522]/78">
                      {role.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#12552A]/10 pt-3">
                    <p className="text-xs font-medium text-[#202522]/65">
                      {role.timeCommitment}
                    </p>
                    <Link
                      to={`/volunteer?area=${encodeURIComponent(targetMission)}`}
                      className="mt-2 inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#12552A] hover:text-[#0AB51A]"
                    >
                      <span>{t.common.volunteerWithUs}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t.common.partnerWithUs}
              title={partnerSectionTitle}
            />
            <Link
              to="/partner"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 hover:text-[#0AB51A]"
            >
              <span>{t.forms.partnerTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.involve.partnerships.map((tier, idx) => (
              <SectionReveal
                key={tier.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between rounded-[24px] border border-[#12552A]/12 bg-[#E8FFF4] p-7"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#12552A]">
                    <Handshake className="h-5 w-5 text-[#0A7E16]" />
                  </span>
                  <span className="mt-3 block font-display text-xs font-bold text-[#0A7E16] uppercase">
                    {tier.audience}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-[#12552A]">
                    {tier.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#202522]/80">
                    {tier.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[#202522]/78">
                    {tier.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0AB51A]" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/partner"
                  className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] hover:text-[#0AB51A]"
                >
                  <span>{t.common.partnerWithUs}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* UPI Donate Strip */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionReveal className="flex flex-col justify-between gap-6 rounded-[26px] bg-[#12552A] p-7 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[#E2F72F]">
                <HeartHandshake className="h-5 w-5" />
                <span className="font-display text-xs font-bold tracking-wider uppercase">
                  {t.donation.eyebrow}
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                {t.donation.headline}
              </h2>
              <p className="mt-2 text-sm text-[#E8FFF4]/85">
                {t.donation.subtitle}
              </p>
            </div>
            <ActionPillButton to="/donate" variant="lime">
              {t.common.donateNow}
            </ActionPillButton>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.faq.eyebrow}
            title={t.faq.title}
            align="center"
          />
          <div className="mt-8">
            <FAQAccordion items={involvedFaqs} />
          </div>
        </div>
      </section>

      <CTASection
        title={t.contact.title}
        description={t.contact.subtitle}
        primaryLabel={t.common.contactUs}
        primaryTo="/contact"
        secondaryLabel={t.faq.viewAllFaq}
        secondaryTo="/faq"
      />
    </div>
  );
}
