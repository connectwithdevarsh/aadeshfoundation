import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  HeartHandshake,
  Mail,
  MessageCircle,
  PhoneCall,
  Sprout,
  Target,
} from 'lucide-react';
import logoSrc from '../assets/aadesh-logo.png';
import {
  FOUNDATION_INFO,
  ROADMAP_STEPS,
  STORY_MEDIA,
} from '../data/foundationData';
import { MISSION_ORDER } from '../data/pagesData';
import { useTranslation } from '../i18n';
import type { MissionArea } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/common/SectionReveal';
import { MissionCard } from '../components/cards/MissionCard';
import { CTASection } from '../components/common/CTASection';
import { ActionPillButton } from '../components/common/ActionPillButton';

export function AboutPage() {
  const { t, language } = useTranslation();
  const [selectedStatement, setSelectedStatement] = useState<'mission' | 'vision'>('vision');
  const [activeMissionId, setActiveMissionId] = useState<MissionArea['id']>('healthcare');

  const eyebrow =
    language === 'gu'
      ? 'આદેશ ફાઉન્ડેશન વિશે'
      : language === 'hi'
        ? 'आदेश फाउंडेशन के बारे में'
        : 'About Aadesh Foundation';

  const heroTitle = `${t.story.headlineLine1} ${t.story.headlineLine2}`;

  const valueDescs =
    language === 'gu'
      ? [
          'પોષણ અને નિવારક આરોગ્યમાં પરિવારોની વાસ્તવિક જરૂરિયાત મુજબ કાળજીભર્યો સહયોગ.',
          'દરેક વડીલ, માતા-પિતા અને બાળકનું પૂરા સન્માન સાથે સ્વાગત.',
          'પહેલા ધીરજપૂર્વક સાંભળવું જેથી સહયોગ સાચી રીતે પરિવાર સુધી પહોંચે.',
          'સ્થાનિક સ્વયંસેવકો, તબીબી ભાગીદારો અને સમુદાય જૂથો સાથે મળીને લાંબા ગાળાનો ઉકેલ.',
        ]
      : language === 'hi'
        ? [
            'पोषण और निवारक स्वास्थ्य में परिवारों की वास्तविक ज़रूरतों के अनुसार व्यावहारिक सहयोग।',
            'हर बुज़ुर्ग, माता-पिता और बच्चे का पूरे सम्मान के साथ स्वागत।',
            'पहले धैर्य से सुनना ताकि मदद सही समय पर परिवार तक पहुँचे।',
            'स्थानीय स्वयंसेवकों, चिकित्सा भागीदारों और समूहों के साथ स्थायी सामुदायिक सेवा।',
          ]
        : [
            'Attentive, practical support tailored to real family needs in nutrition and preventive health.',
            'Welcoming every elder, parent, and child with deep respect and zero stigma.',
            'Listening patiently first so guidance and outreach meet people where they are.',
            'Collaborating with local volunteers, medical partners, and civic groups so care lasts.',
          ];

  const leadershipTitle =
    language === 'gu'
      ? 'સ્થાપક અને સત્તાવાર પ્રતિનિધિ'
      : language === 'hi'
        ? 'संस्थापक एवं आधिकारिक प्रतिनिधि'
        : 'Founder & Official Representative';

  const journeyTitle =
    language === 'gu'
      ? '2026 સુધીની અમારી સેવા યાત્રા'
      : language === 'hi'
        ? '2026 तक की हमारी सेवा यात्रा'
        : 'Our road to the 2026 launch';

  return (
    <div>
      <PageHero
        eyebrow={`${eyebrow} · ${t.common.regdLabel}`}
        title={heroTitle}
        subtitle={t.hero.subtitle}
        surface="mint"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.about },
        ]}
        image={STORY_MEDIA.image}
        imageAlt={STORY_MEDIA.alt}
        imageCaption={t.common.launchBadge}
        actions={
          <>
            <ActionPillButton to="/our-work" variant="forest">
              {t.common.exploreWork}
            </ActionPillButton>
            <ActionPillButton to="/donate" variant="charcoal">
              {t.common.donateNow}
            </ActionPillButton>
          </>
        }
      />

      {/* Introduction + Sprout Brand Story */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <SectionReveal className="lg:col-span-5">
              <div className="rounded-[28px] border border-[#0D6E6E]/12 bg-[#0D6E6E] p-6 text-white shadow-xl shadow-[#0D6E6E]/12 sm:p-10">
                <div className="flex flex-col gap-4 min-[380px]:flex-row min-[380px]:items-center sm:gap-5">
                  <div className="h-20 w-20 shrink-0 rounded-2xl bg-[#F6FAF8] p-3 shadow-sm">
                    <img
                      src={logoSrc}
                      alt={t.common.brandName}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-white">
                      {t.common.brandName}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F8C978]">
                      {t.common.tagline}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#E5F6EE]/80">
                      {t.common.regdLabel} · {t.common.founderLine}
                    </p>
                  </div>
                </div>
                <blockquote className="mt-6 border-t border-white/15 pt-6 text-base leading-relaxed font-medium text-[#E5F6EE]">
                  “{t.story.belief}”
                </blockquote>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-7">
              <SectionHeading
                eyebrow={t.story.eyebrow}
                title={heroTitle}
              />
              <div className="mt-5 space-y-4 text-[1.02rem] leading-[1.75] text-[#0D2622]/82">
                <p>{t.story.p1}</p>
                <p>{t.story.p2}</p>
                <p>{t.story.p3}</p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <StaggerItem>
              <button
                type="button"
                aria-pressed={selectedStatement === 'mission'}
                onClick={() => setSelectedStatement('mission')}
                className={`af-card-transition af-card-pressable group h-full w-full cursor-pointer rounded-[26px] border p-7 text-left sm:p-10 ${
                  selectedStatement === 'mission' ? 'af-card-active' : 'af-card-idle'
                }`}
              >
                <span
                  className={`af-card-icon inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 ${
                    selectedStatement === 'mission'
                      ? 'bg-white text-[#0D6E6E] shadow-sm'
                      : 'bg-[#E5F6EE] text-[#0D6E6E]'
                  }`}
                >
                  <Target className="h-6 w-6" />
                </span>
                <h2
                  className={`af-card-title mt-5 font-display text-2xl font-extrabold transition-colors ${
                    selectedStatement === 'mission' ? 'text-white' : 'text-[#0D6E6E]'
                  }`}
                >
                  {t.missionVision.missionTitle}
                </h2>
                <p
                  className={`af-card-body mt-3 text-[0.98rem] leading-relaxed transition-colors ${
                    selectedStatement === 'mission' ? 'text-[#D8EFEA]' : 'text-[#0D2622]/80'
                  }`}
                >
                  {t.missionVision.missionText}
                </p>
              </button>
            </StaggerItem>

            <StaggerItem>
              <button
                type="button"
                aria-pressed={selectedStatement === 'vision'}
                onClick={() => setSelectedStatement('vision')}
                className={`af-card-transition af-card-pressable group h-full w-full cursor-pointer rounded-[26px] border p-7 text-left sm:p-10 ${
                  selectedStatement === 'vision' ? 'af-card-active' : 'af-card-idle'
                }`}
              >
                <span
                  className={`af-card-icon inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 ${
                    selectedStatement === 'vision'
                      ? 'bg-white text-[#0D6E6E] shadow-sm'
                      : 'bg-[#E5F6EE] text-[#0D6E6E]'
                  }`}
                >
                  <Compass className="h-6 w-6" />
                </span>
                <h2
                  className={`af-card-title mt-5 font-display text-2xl font-extrabold transition-colors ${
                    selectedStatement === 'vision' ? 'text-white' : 'text-[#0D6E6E]'
                  }`}
                >
                  {t.missionVision.visionTitle}
                </h2>
                <p
                  className={`af-card-body mt-3 text-[0.98rem] leading-relaxed transition-colors ${
                    selectedStatement === 'vision' ? 'text-[#D8EFEA]' : 'text-[#0D2622]/82'
                  }`}
                >
                  {t.missionVision.visionText}
                </p>
              </button>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <SectionHeading
            eyebrow={t.whyUs.eyebrow}
            title={t.missionVision.title}
          />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.common.values.map((val, idx) => (
              <StaggerItem
                key={val}
                className="rounded-[22px] border border-[#0D6E6E]/12 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F6EE] text-[#0D6E6E]">
                  <Sprout className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D6E6E]">
                  {val}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0D2622]/78">
                  {valueDescs[idx] ?? valueDescs[0]}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Founder & Official Representative (Strictly Verified Info) */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <SectionReveal className="rounded-[28px] border border-[#0D6E6E]/12 bg-[#ECE9DA]/80 p-6 sm:p-11">
            <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#0D6E6E] uppercase">
              {leadershipTitle} · {t.common.regdLabel}
            </span>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#0D6E6E]/12 bg-white p-6">
                <p className="font-display text-xs font-bold text-[#0D6E6E] uppercase">
                  {t.contact.founderCardRole}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {t.common.founderName}
                </h2>
                <p className="mt-1 text-sm text-[#0D2622]/75">
                  {t.common.founderLine}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0D6E6E] px-4 py-2 font-display text-xs font-bold text-white hover:bg-[#095555]"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{t.common.founderPhone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-[#E5F6EE] px-4 py-2 font-display text-xs font-bold text-[#0D6E6E] hover:bg-[#095555] hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.common.chatWhatsapp}</span>
                  </a>
                  <a
                    href={`mailto:${FOUNDATION_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-[#F6FAF8] px-4 py-2 font-display text-xs font-bold text-[#0D6E6E]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{FOUNDATION_INFO.email}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#0D6E6E]/12 bg-white p-6">
                <p className="font-display text-xs font-bold text-[#0D6E6E] uppercase">
                  {t.contact.repCardRole}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {t.common.repName}
                </h2>
                <p className="mt-1 text-sm text-[#0D2622]/75">
                  {t.common.brandLegal} · {t.common.regdLabel}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${FOUNDATION_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0D6E6E] px-4 py-2 font-display text-xs font-bold text-white hover:bg-[#095555]"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{t.common.repPhone}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-[#F6FAF8] px-4 py-2 font-display text-xs font-bold text-[#0D6E6E] hover:bg-[#E5F6EE]"
                  >
                    <HeartHandshake className="h-3.5 w-3.5" />
                    <span>{t.common.contactUs}</span>
                  </Link>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Journey & Milestones */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <SectionHeading eyebrow={t.common.launchBadge} title={journeyTitle} />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_STEPS.map((step) => (
              <StaggerItem
                key={step.phase}
                className="rounded-[22px] border border-[#0D6E6E]/12 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                  {step.phase}
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0D6E6E]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0D2622]/78">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Mission Areas */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <SectionHeading
            eyebrow={t.missions.sectionEyebrow}
            title={t.missions.sectionTitle}
            subtitle={t.missions.sectionSub}
          />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MISSION_ORDER.map((id) => (
              <StaggerItem key={id}>
                <MissionCard
                  missionId={id}
                  isActive={activeMissionId === id}
                  onActivate={() => setActiveMissionId(id)}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title={t.involve.title}
        description={t.involve.subtitle}
        primaryLabel={t.common.getInvolved}
        primaryTo="/get-involved"
        secondaryLabel={t.common.donateNow}
        secondaryTo="/donate"
      />
    </div>
  );
}
