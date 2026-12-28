import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import { useTranslation } from '../i18n';
import { PageHero } from '../components/common/PageHero';
import { SectionReveal } from '../components/common/SectionReveal';

export function PrivacyPage() {
  const { t, language } = useTranslation();

  const sections =
    language === 'gu'
      ? [
          {
            title: '1. ફ્રન્ટએન્ડ-માત્ર માળખું અને ડેટા સંગ્રહ નહીં',
            body: `${t.common.brandLegal} (${t.common.regdLabel}) ની આ વેબસાઇટ સંપૂર્ણપણે સ્ટેટિક ફ્રન્ટએન્ડ પોર્ટલ છે. અહીં કોઈ બેકએન્ડ સર્વર, ડેટાબેઝ કે યુઝર લોગિન નથી.`,
          },
          {
            title: '2. સંપર્ક, સ્વયંસેવક અને ભાગીદારી ફોર્મ',
            body: `ફોર્મમાં દાખલ કરેલી વિગતો ફક્ત તમારા બ્રાઉઝરમાં WhatsApp સંદેશ તૈયાર કરવા પૂરતી જ રહે છે. સંદેશ મોકલવો કે નહીં તે સંપૂર્ણપણે તમારી મરજી પર છે.`,
          },
          {
            title: '3. UPI દાન સુરક્ષા',
            body: `આ વેબસાઇટ UPI PIN, બેંક ઓળખપત્ર અથવા કાર્ડ વિગતો સાચવતી નથી. ચુકવણી માત્ર તમારી પોતાની UPI એપમાં થાય છે.`,
          },
          {
            title: '4. સંપર્ક વિગતો',
            body: `પ્રશ્નો માટે સ્થાપક ${FOUNDATION_INFO.founderName} (${FOUNDATION_INFO.founderPhoneDisplay}, ${FOUNDATION_INFO.email}) અથવા પ્રતિનિધિ ${FOUNDATION_INFO.contactPerson} (${FOUNDATION_INFO.phoneDisplay}) નો સંપર્ક કરો.`,
          },
        ]
      : language === 'hi'
        ? [
            {
              title: '1. फ्रंटएंड-मात्र संरचना (कोई सर्वर संग्रहण नहीं)',
              body: `${t.common.brandLegal} (${t.common.regdLabel}) की यह वेबसाइट पूरी तरह स्टैटिक फ्रंटएंड पोर्टल है। इसमें कोई बैकएंड सर्वर, डेटाबेस या यूजर लॉगिन नहीं है।`,
            },
            {
              title: '2. संपर्क, स्वयंसेवक और साझेदारी फॉर्म',
              body: `फॉर्म में दर्ज विवरण केवल आपके ब्राउज़र में WhatsApp संदेश तैयार करने तक सीमित रहते हैं। कोई भी व्यक्तिगत डेटा वेबसाइट पर संग्रहीत नहीं होता।`,
            },
            {
              title: '3. UPI दान सुरक्षा',
              body: `यह वेबसाइट कभी भी UPI पिन, बैंक पासवर्ड या कार्ड विवरण नहीं मांगती या संग्रहीत नहीं करती। भुगतान केवल आपके अपने UPI ऐप में पूरा होता है।`,
            },
            {
              title: '4. आधिकारिक संपर्क',
              body: `किसी भी प्रश्न के लिए संस्थापक ${FOUNDATION_INFO.founderName} (${FOUNDATION_INFO.founderPhoneDisplay}, ${FOUNDATION_INFO.email}) या प्रतिनिधि ${FOUNDATION_INFO.contactPerson} (${FOUNDATION_INFO.phoneDisplay}) से संपर्क करें।`,
            },
          ]
        : [
            {
              title: '1. Frontend-Only Architecture & Zero Server Storage',
              body: `This website for ${t.common.brandLegal} (${t.common.regdLabel}) is a static frontend website with no backend server, no database, and no user account system.`,
            },
            {
              title: '2. Contact, Volunteer & Partnership Forms',
              body: `Information you enter into our forms remains locally on your own device solely to format a WhatsApp message. You remain in complete control before sending.`,
            },
            {
              title: '3. UPI Donation Safeguards',
              body: `We never ask for or store UPI PINs, bank passwords, or card numbers. Donations via UPI ID ${FOUNDATION_INFO.upiId} are authorized directly inside your own UPI application.`,
            },
            {
              title: '4. Official Contact',
              body: `For questions, please contact founder ${FOUNDATION_INFO.founderName} (${FOUNDATION_INFO.founderPhoneDisplay}, ${FOUNDATION_INFO.email}) or representative ${FOUNDATION_INFO.contactPerson} (${FOUNDATION_INFO.phoneDisplay}).`,
            },
          ];

  return (
    <div>
      <PageHero
        eyebrow={t.legal.draftBadge}
        title={t.legal.privacyTitle}
        subtitle={t.legal.privacySubtitle}
        surface="mint"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.legal.privacyTitle },
        ]}
      />

      <div className="border-b border-amber-300/60 bg-amber-50">
        <div className="mx-auto flex max-w-[900px] items-start gap-3 px-5 py-4 text-xs text-amber-950 sm:px-8 sm:text-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <span>{t.legal.draftNotice}</span>
        </div>
      </div>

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
                    href={`#privacy-section-${idx}`}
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
                  id={`privacy-section-${idx}`}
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
      </article>
    </div>
  );
}
