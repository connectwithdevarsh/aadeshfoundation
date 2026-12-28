import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, PhoneCall } from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import { useTranslation } from '../i18n';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { VolunteerForm } from '../components/forms/VolunteerForm';

const roleAreaId: Record<string, string> = {
  'food-drive': 'hungry-relief',
  'health-camp': 'healthcare',
  'kidney-awareness': 'kidney-awareness',
  'community-support': 'social-welfare',
};

function normalizeInitialArea(raw: string | null): string {
  if (!raw) return 'hungry-relief';
  const low = raw.toLowerCase();
  if (low.includes('welfare')) return 'social-welfare';
  if (low.includes('health')) return 'healthcare';
  if (low.includes('kidney')) return 'kidney-awareness';
  return 'hungry-relief';
}

export function VolunteerPage() {
  const { t, language } = useTranslation();
  const [searchParams] = useSearchParams();
  const [selectedArea, setSelectedArea] = useState(() =>
    normalizeInitialArea(searchParams.get('area'))
  );

  const stepEyebrow =
    language === 'gu'
      ? 'પગલું ૧ · ભૂમિકા પસંદ કરો'
      : language === 'hi'
        ? 'चरण 1 · भूमिका चुनें'
        : 'Step 1 · Choose a Role';

  const rolesHeading =
    language === 'gu'
      ? 'સ્વયંસેવક ભૂમિકાઓ'
      : language === 'hi'
        ? 'स्वयंसेवक भूमिकाएँ'
        : 'Volunteer roles';

  const rolesSub =
    language === 'gu'
      ? 'ફોર્મમાં પસંદ કરવા માટે કોઈપણ ભૂમિકા પર ક્લિક કરો.'
      : language === 'hi'
        ? 'फॉर्म में चुनने के लिए किसी भी भूमिका पर टैप करें।'
        : 'Tap any role to select it in the volunteer form.';

  return (
    <div>
      <PageHero
        eyebrow={`${t.common.volunteerWithUs} · ${t.common.regdLabel}`}
        title={t.involve.title}
        subtitle={t.involve.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.getInvolved, href: '/get-involved' },
          { label: t.common.volunteerWithUs },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Role Picker */}
            <SectionReveal className="lg:sticky lg:top-24 lg:col-span-5">
              <SectionHeading
                eyebrow={stepEyebrow}
                title={rolesHeading}
                subtitle={rolesSub}
              />

              <div className="mt-6 space-y-3.5">
                {t.involve.roles.map((role) => {
                  const areaKey = roleAreaId[role.id] ?? 'hungry-relief';
                  const active = selectedArea === areaKey;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedArea(areaKey)}
                      className={`af-card-transition af-card-pressable min-h-[44px] w-full cursor-pointer rounded-2xl border p-5 text-left ${
                        active ? 'af-card-active' : 'af-card-idle'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`af-card-accent font-display text-xs font-bold uppercase transition-colors ${
                            active ? 'text-[#F5B056]' : 'text-[#0D6E6E]'
                          }`}
                        >
                          {role.missionArea}
                        </span>
                        {active && (
                          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-white" />
                        )}
                      </div>
                      <h3
                        className={`af-card-title mt-1.5 font-display text-lg font-extrabold transition-colors ${
                          active ? 'text-white' : 'text-[#0D6E6E]'
                        }`}
                      >
                        {role.title}
                      </h3>
                      <p
                        className={`af-card-body mt-1 text-xs leading-relaxed transition-colors ${
                          active ? 'text-[#D8EFEA]' : 'text-[#0D2622]/75'
                        }`}
                      >
                        {role.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#0D6E6E]/12 bg-white p-5">
                <p className="font-display text-sm font-bold text-[#0D6E6E]">
                  {t.contact.founderCardRole}
                </p>
                <p className="mt-1 text-xs text-[#0D2622]/75">
                  {t.common.founderName} · {t.common.founderPhone}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0D6E6E] hover:text-[#0D6E6E]"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{t.common.callDirect}</span>
                  </a>
                  <a
                    href={`mailto:${FOUNDATION_INFO.email}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0D6E6E] hover:text-[#0D6E6E]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{FOUNDATION_INFO.email}</span>
                  </a>
                </div>
              </div>
            </SectionReveal>

            {/* Right Volunteer Form */}
            <SectionReveal delay={0.08} className="lg:col-span-7">
              <VolunteerForm defaultArea={selectedArea} />
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
