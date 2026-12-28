import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import { useTranslation } from '../i18n';
import { PageHero } from '../components/common/PageHero';
import { SectionReveal } from '../components/common/SectionReveal';
import { LegalDeveloperAttribution } from '../components/common/LegalDeveloperAttribution';

export function TermsPage() {
  const { t, language } = useTranslation();

  const sections =
    language === 'gu'
      ? [
          {
            title: '1. આરોગ્ય અને કિડની જાગૃતિ અસ્વીકરણ',
            body: `આરોગ્ય અને કિડની જાગૃતિની તમામ માહિતી માત્ર જનજાગૃતિ માટે છે — તે તબીબી સારવાર કે નિદાનનો વિકલ્પ નથી. વ્યક્તિગત તબીબી સલાહ માટે ડૉક્ટરનો સંપર્ક કરો.`,
          },
          {
            title: '2. UPI દાન અને કર મુક્તિ સ્પષ્ટતા',
            body: `સત્તાવાર UPI ID (${FOUNDATION_INFO.upiId}) દ્વારા કરવામાં આવતા સહયોગ માટે આ વેબસાઇટ નકલી રસીદ બનાવતી નથી કે 80G કર મુક્તિનો દાવો કરતી નથી.`,
          },
          {
            title: '3. સંપર્ક',
            body: `વિગતોની પુષ્ટિ માટે ${FOUNDATION_INFO.founderName} (${FOUNDATION_INFO.founderPhoneDisplay}, ${FOUNDATION_INFO.email}) અથવા ${FOUNDATION_INFO.contactPerson} (${FOUNDATION_INFO.phoneDisplay}) નો સંપર્ક કરો.`,
          },
        ]
      : language === 'hi'
        ? [
            {
              title: '1. स्वास्थ्य एवं किडनी जागरूकता अस्वीकरण',
              body: `इस वेबसाइट पर साझा की गई स्वास्थ्य जानकारी केवल जन-जागरूकता के लिए है और चिकित्सा निदान या उपचार की जगह नहीं लेती। व्यक्तिगत सलाह के लिए डॉक्टर से परामर्श लें।`,
            },
            {
              title: '2. UPI दान एवं कर-छूट स्पष्टता',
              body: `आधिकारिक UPI ID (${FOUNDATION_INFO.upiId}) के माध्यम से दिए गए योगदान के लिए यह वेबसाइट कोई नकली रसीद नहीं बनाती और न ही 80G कर-छूट का दावा करती है।`,
            },
            {
              title: '3. संपर्क',
              body: `विवरण की पुष्टि के लिए संस्थापक ${FOUNDATION_INFO.founderName} (${FOUNDATION_INFO.founderPhoneDisplay}, ${FOUNDATION_INFO.email}) या प्रतिनिधि ${FOUNDATION_INFO.contactPerson} (${FOUNDATION_INFO.phoneDisplay}) से संपर्क करें।`,
            },
          ]
        : [
            {
              title: '1. Health & Kidney Awareness Disclaimer',
              body: `All health and kidney-awareness content on this site is general public education only and does not substitute for qualified medical advice, diagnosis, or emergency clinical care.`,
            },
            {
              title: '2. Donations & Tax Clarification',
              body: `This portal issues no automated payment receipts and makes no unverified 80G/12A tax-exemption claims. Any contribution via UPI (${FOUNDATION_INFO.upiId}) happens inside your own UPI app.`,
            },
            {
              title: '3. Contact',
              body: `To confirm operational details directly, contact founder ${FOUNDATION_INFO.founderName} (${FOUNDATION_INFO.founderPhoneDisplay}, ${FOUNDATION_INFO.email}) or representative ${FOUNDATION_INFO.contactPerson} (${FOUNDATION_INFO.phoneDisplay}).`,
            },
          ];

  return (
    <div>
      <PageHero
        eyebrow={`${t.common.brandName} · ${t.common.regdLabel}`}
        title={t.legal.termsTitle}
        subtitle={t.legal.termsSubtitle}
        surface="mint"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.legal.termsTitle },
        ]}
      />

      <article className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-start gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <aside className="rounded-2xl border border-[#0D6E6E]/12 bg-white p-5 lg:sticky lg:top-24 lg:col-span-4">
            <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
              {t.legal.onThisPage}
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium text-[#0D6E6E]">
              {sections.map((s, idx) => (
                <li key={s.title}>
                  <a
                    href={`#terms-section-${idx}`}
                    className="inline-block py-0.5 underline decoration-[#0D6E6E]/30 underline-offset-4 transition-colors hover:text-[#074444] hover:decoration-[#0D6E6E]"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 font-display text-xs font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/50 underline-offset-4 hover:text-[#0D6E6E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.common.backHome}</span>
            </Link>
          </aside>

          <div className="space-y-6 text-[0.98rem] leading-[1.8] text-[#0D2622]/85 lg:col-span-8">
            {sections.map((sec, idx) => (
              <SectionReveal key={sec.title} delay={idx * 0.04}>
                <section
                  id={`terms-section-${idx}`}
                  className="scroll-mt-24 rounded-[24px] border border-[#0D6E6E]/12 bg-white p-6 shadow-xs transition-shadow hover:shadow-md sm:p-9"
                >
                  <h2 className="font-display text-xl font-extrabold text-[#0D6E6E]">
                    {sec.title}
                  </h2>
                  <p className="mt-3">{sec.body}</p>
                </section>
              </SectionReveal>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
          <LegalDeveloperAttribution />
        </div>
      </article>
    </div>
  );
}
