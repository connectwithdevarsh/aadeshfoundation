import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Handshake, HeartHandshake, Users } from 'lucide-react';
import { useTranslation } from '../i18n';
import type { FaqCategory, FaqItem } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/common/SectionReveal';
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
  const [activeStepNum, setActiveStepNum] = useState<string>(
    t.involve.howSteps[0]?.num ?? '01'
  );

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
            <ActionPillButton to="/partner" variant="charcoal">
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

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.involve.howSteps.map((step) => {
              const isSelected = activeStepNum === step.num;
              return (
                <StaggerItem key={step.num}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveStepNum(step.num)}
                    className={`af-card-transition af-card-pressable h-full w-full cursor-pointer rounded-[24px] border p-7 text-center ${
                      isSelected ? 'af-card-active' : 'af-card-idle'
                    }`}
                  >
                    <span
                      className={`af-card-icon mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-extrabold transition-all duration-300 ${
                        isSelected
                          ? 'bg-white text-[#0D6E6E] shadow-sm'
                          : 'bg-[#0D6E6E] text-[#F8C978]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <h3
                      className={`af-card-title mt-4 font-display text-xl font-extrabold transition-colors ${
                        isSelected ? 'text-white' : 'text-[#0D6E6E]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`af-card-body mt-2 text-sm leading-relaxed transition-colors ${
                        isSelected ? 'text-[#D8EFEA]' : 'text-[#0D2622]/78'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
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
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/50 decoration-2 underline-offset-4 hover:text-[#074444]"
            >
              <span>{t.forms.volunteerTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {t.involve.roles.map((role) => {
              const targetMission = roleMissionId[role.id] ?? 'hungry-relief';
              return (
                <StaggerItem key={role.id}>
                  <div className="af-card-transition af-card-idle af-card-pressable flex h-full flex-col justify-between rounded-[22px] border p-6">
                    <div>
                      <span className="af-card-icon inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F6EE] text-[#0D6E6E] transition-colors">
                        <Users className="h-5 w-5" />
                      </span>
                      <span className="af-card-accent mt-3 block font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase transition-colors">
                        {role.missionArea}
                      </span>
                      <h3 className="af-card-title mt-1 font-display text-lg font-extrabold text-[#0D6E6E] transition-colors">
                        {role.title}
                      </h3>
                      <p className="af-card-body mt-2 text-sm leading-relaxed text-[#0D2622]/78 transition-colors">
                        {role.description}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-[#0D6E6E]/10 pt-3">
                      <p className="af-card-body text-xs font-medium text-[#0D2622]/65 transition-colors">
                        {role.timeCommitment}
                      </p>
                      <Link
                        to={`/volunteer?area=${encodeURIComponent(targetMission)}`}
                        className="af-card-accent mt-2 inline-flex items-center gap-1.5 rounded-lg font-display text-xs font-bold text-[#0D6E6E] hover:text-[#074444] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                      >
                        <span>{t.common.volunteerWithUs}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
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
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/50 decoration-2 underline-offset-4 hover:text-[#074444]"
            >
              <span>{t.forms.partnerTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.involve.partnerships.map((tier) => (
              <StaggerItem key={tier.id}>
                <div className="af-card-transition af-card-mint af-card-pressable flex h-full flex-col justify-between rounded-[24px] border p-7">
                  <div>
                    <span className="af-card-icon inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0D6E6E] transition-colors">
                      <Handshake className="h-5 w-5 text-[#0D6E6E]" />
                    </span>
                    <span className="af-card-accent mt-3 block font-display text-xs font-bold text-[#0D6E6E] uppercase transition-colors">
                      {tier.audience}
                    </span>
                    <h3 className="af-card-title mt-1 font-display text-xl font-extrabold text-[#0D6E6E] transition-colors">
                      {tier.title}
                    </h3>
                    <p className="af-card-body mt-2.5 text-sm leading-relaxed text-[#0D2622]/80 transition-colors">
                      {tier.description}
                    </p>
                    <ul className="af-card-body mt-4 space-y-2 text-xs text-[#0D2622]/78 transition-colors">
                      {tier.examples.map((ex) => (
                        <li key={ex} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/partner"
                    className="af-card-accent mt-6 inline-flex items-center gap-2 rounded-lg font-display text-sm font-bold text-[#0D6E6E] hover:text-[#074444] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                  >
                    <span>{t.common.partnerWithUs}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* UPI Donate Strip */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <SectionReveal className="flex flex-col justify-between gap-6 rounded-[26px] bg-[#0D6E6E] p-7 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[#F8C978]">
                <HeartHandshake className="h-5 w-5" />
                <span className="font-display text-xs font-bold tracking-wider uppercase">
                  {t.donation.eyebrow}
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                {t.donation.headline}
              </h2>
              <p className="mt-2 text-sm text-[#E5F6EE]/85">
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
