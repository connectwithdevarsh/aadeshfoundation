import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
  UserCheck,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import type { InvolveOption } from '../../types/foundation';
import { SectionReveal } from '../common/SectionReveal';

interface ContactConnectSectionProps {
  presetInterest: InvolveOption['interestValue'] | 'Need support';
  presetArea?: string;
  presetNonce: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

type TopicKey = 'general' | 'volunteer' | 'partner' | 'support' | 'need';
type AreaKey = '' | 'hungry-relief' | 'social-welfare' | 'healthcare' | 'kidney-awareness';

function toTopicKey(val?: string): TopicKey {
  if (!val) return 'volunteer';
  const low = val.toLowerCase();
  if (low.includes('partner')) return 'partner';
  if (low.includes('support a cause')) return 'support';
  if (low.includes('need')) return 'need';
  if (low.includes('general')) return 'general';
  return 'volunteer';
}

function toAreaKey(val?: string): AreaKey {
  if (!val) return '';
  const low = val.toLowerCase();
  if (low.includes('hung')) return 'hungry-relief';
  if (low.includes('welfare')) return 'social-welfare';
  if (low.includes('health')) return 'healthcare';
  if (low.includes('kidney')) return 'kidney-awareness';
  return '';
}

export function ContactConnectSection({
  presetInterest,
  presetArea,
  presetNonce,
}: ContactConnectSectionProps) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topicKey, setTopicKey] = useState<TopicKey>(() => toTopicKey(presetInterest));
  const [areaKey, setAreaKey] = useState<AreaKey>(() => toAreaKey(presetArea));
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedText, setSubmittedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTopicKey(toTopicKey(presetInterest));
    if (presetArea !== undefined) setAreaKey(toAreaKey(presetArea));
  }, [presetInterest, presetArea, presetNonce]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = t.forms.errors.name;
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = t.forms.errors.phone;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const topicLabel = t.forms.topics[topicKey];
    const areaLabel = areaKey ? t.missions.items[areaKey].title : '';

    const composed = [
      `Hello ${t.common.brandName} (${t.common.regdLabel}), I would like to connect.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Topic: ${topicLabel}`,
      areaLabel ? `Mission area: ${areaLabel}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedText(composed);

    const whatsappUrl = `https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}?text=${encodeURIComponent(
      composed
    )}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyDetails = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Official Contact Details */}
          <SectionReveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0AB51A]" aria-hidden="true" />
              <span>{t.contact.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.55rem]">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[#202522]/78">
              {t.contact.subtitle}
            </p>

            {/* Primary Contact Cards */}
            <div className="mt-7 space-y-4">
              {/* Founder Payal Chavda */}
              <div className="rounded-[22px] border border-[#12552A]/12 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFF4] text-[#12552A]">
                    <UserCheck className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold tracking-wider text-[#0A7E16] uppercase">
                      {t.contact.founderCardRole}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-[#12552A]">
                      {t.common.founderName}
                    </h3>
                    <div className="mt-1.5 flex flex-col gap-1 text-sm">
                      <a
                        href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                        className="inline-flex items-center gap-2 font-semibold text-[#202522] hover:text-[#0AB51A]"
                      >
                        <PhoneCall className="h-4 w-4 text-[#0AB51A]" />
                        <span>{t.common.founderPhone}</span>
                      </a>
                      <a
                        href={`mailto:${FOUNDATION_INFO.email}`}
                        className="inline-flex items-center gap-2 font-semibold text-[#202522] hover:text-[#0AB51A]"
                      >
                        <Mail className="h-4 w-4 text-[#0AB51A]" />
                        <span className="break-all">{FOUNDATION_INFO.email}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#12552A]/20 bg-[#F6F5EE] px-4 py-2.5 font-display text-xs font-bold text-[#12552A] transition-colors hover:bg-[#E8FFF4]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>{t.common.callDirect}</span>
                  </a>
                  <a
                    href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12552A] px-4 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#0AB51A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.common.chatWhatsapp}</span>
                  </a>
                </div>
              </div>

              {/* Representative Desk */}
              <div className="rounded-[22px] border border-[#12552A]/12 bg-[#E8FFF4]/55 p-5 text-sm">
                <p className="text-xs font-bold tracking-wider text-[#12552A] uppercase">
                  {t.contact.repCardRole}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display font-bold text-[#12552A]">
                    {t.common.repName}
                  </span>
                  <a
                    href={`tel:${FOUNDATION_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#12552A] hover:text-[#0A7E16]"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-[#0AB51A]" />
                    <span>{t.common.repPhone}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <span className="text-xs text-[#202522]/65">
                  {t.common.regdLabel} · {t.common.launchBadge}
                </span>
                <Link
                  to="/contact"
                  className="font-display text-xs font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 hover:text-[#0A7E16]"
                >
                  {t.common.contactUs} →
                </Link>
              </div>
            </div>
          </SectionReveal>

          {/* Right: Direct WhatsApp Inquiry Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[26px] border border-[#12552A]/12 bg-white p-6 shadow-lg shadow-[#12552A]/6 sm:p-9"
            >
              <h3 className="font-display text-2xl font-extrabold text-[#12552A]">
                {t.forms.contactTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#202522]/75">
                {t.forms.noServerNote}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
                  >
                    {t.forms.fullName}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.forms.fullNamePh}
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#202522] transition-colors placeholder:text-[#202522]/45 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200'
                        : 'border-[#12552A]/20 bg-[#F6F5EE]/50 focus:border-[#0AB51A] focus:bg-white focus:ring-[#0AB51A]/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
                  >
                    {t.forms.phone}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.forms.phonePh}
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#202522] transition-colors placeholder:text-[#202522]/45 focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200'
                        : 'border-[#12552A]/20 bg-[#F6F5EE]/50 focus:border-[#0AB51A] focus:bg-white focus:ring-[#0AB51A]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-interest"
                    className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
                  >
                    {t.forms.interest}
                  </label>
                  <select
                    id="contact-interest"
                    value={topicKey}
                    onChange={(e) => setTopicKey(e.target.value as TopicKey)}
                    className="w-full rounded-xl border border-[#12552A]/20 bg-[#F6F5EE]/50 px-4 py-3 text-sm text-[#202522] focus:border-[#0AB51A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0AB51A]/20"
                  >
                    <option value="volunteer">{t.forms.topics.volunteer}</option>
                    <option value="partner">{t.forms.topics.partner}</option>
                    <option value="support">{t.forms.topics.support}</option>
                    <option value="need">{t.forms.topics.need}</option>
                    <option value="general">{t.forms.topics.general}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-area"
                    className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
                  >
                    {t.forms.missionAreaOpt}
                  </label>
                  <select
                    id="contact-area"
                    value={areaKey}
                    onChange={(e) => setAreaKey(e.target.value as AreaKey)}
                    className="w-full rounded-xl border border-[#12552A]/20 bg-[#F6F5EE]/50 px-4 py-3 text-sm text-[#202522] focus:border-[#0AB51A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0AB51A]/20"
                  >
                    <option value="">{t.forms.selectMissionArea}</option>
                    <option value="hungry-relief">{t.missions.items['hungry-relief'].title}</option>
                    <option value="social-welfare">{t.missions.items['social-welfare'].title}</option>
                    <option value="healthcare">{t.missions.items.healthcare.title}</option>
                    <option value="kidney-awareness">{t.missions.items['kidney-awareness'].title}</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
                >
                  {t.forms.message}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.forms.messagePh}
                  className="w-full rounded-xl border border-[#12552A]/20 bg-[#F6F5EE]/50 px-4 py-3 text-sm text-[#202522] placeholder:text-[#202522]/45 focus:border-[#0AB51A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0AB51A]/20"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#12552A] px-7 py-3.5 font-display text-sm font-bold text-white shadow-md shadow-[#12552A]/18 transition-all hover:bg-[#0AB51A] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12552A]"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.forms.submitWhatsapp}</span>
                </button>

                <span className="text-xs text-[#202522]/65">
                  {t.common.founderPhone}
                </span>
              </div>

              {submittedText && (
                <div className="mt-5 rounded-2xl border border-[#0AB51A]/35 bg-[#E8FFF4]/75 p-4 text-sm text-[#12552A]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0A7E16]" />
                    <div>
                      <p className="font-bold">{t.forms.preparedTitle}</p>
                      <p className="mt-1 text-xs text-[#12552A]/85">
                        {t.forms.preparedDesc}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#12552A]/20 bg-white px-3.5 py-1.5 font-display text-xs font-bold text-[#12552A] hover:bg-[#F6F5EE]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied ? t.common.copied : t.forms.copyMessage}</span>
                    </button>
                    <a
                      href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#12552A]/20 bg-white px-3.5 py-1.5 font-display text-xs font-bold text-[#12552A] hover:bg-[#F6F5EE]"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>{t.common.founderPhone}</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
