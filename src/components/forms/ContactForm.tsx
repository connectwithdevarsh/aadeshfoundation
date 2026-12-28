import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, PhoneCall, Send } from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface ContactFormProps {
  defaultInterest?: string;
  defaultArea?: string;
}

interface ContactErrors {
  name?: string;
  phone?: string;
  email?: string;
}

type TopicKey = 'general' | 'volunteer' | 'partner' | 'support' | 'need';
type MissionKey = '' | 'hungry-relief' | 'social-welfare' | 'healthcare' | 'kidney-awareness';

function normalizeTopicKey(raw?: string): TopicKey {
  if (!raw) return 'general';
  const low = raw.toLowerCase();
  if (low.includes('volunteer')) return 'volunteer';
  if (low.includes('partner')) return 'partner';
  if (low.includes('support a cause') || low === 'support') return 'support';
  if (low.includes('need')) return 'need';
  return 'general';
}

function normalizeMissionKey(raw?: string): MissionKey {
  if (!raw) return '';
  const low = raw.toLowerCase();
  if (low.includes('hung')) return 'hungry-relief';
  if (low.includes('welfare')) return 'social-welfare';
  if (low.includes('health')) return 'healthcare';
  if (low.includes('kidney')) return 'kidney-awareness';
  return '';
}

export function ContactForm({
  defaultInterest = 'general',
  defaultArea = '',
}: ContactFormProps) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topicKey, setTopicKey] = useState<TopicKey>(() => normalizeTopicKey(defaultInterest));
  const [areaKey, setAreaKey] = useState<MissionKey>(() => normalizeMissionKey(defaultArea));
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTopicKey(normalizeTopicKey(defaultInterest));
  }, [defaultInterest]);

  useEffect(() => {
    const mapped = normalizeMissionKey(defaultArea);
    if (mapped) setAreaKey(mapped);
  }, [defaultArea]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    const nextErrors: ContactErrors = {};
    if (!name.trim()) nextErrors.name = t.forms.errors.name;
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = t.forms.errors.phone;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.forms.errors.email;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const topicLabel = t.forms.topics[topicKey];
    const areaLabel = areaKey ? t.missions.items[areaKey].title : '';

    const lines = [
      `Hello ${t.common.brandName} (${t.common.regdLabel}), I would like to connect.`,
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    lines.push(`Topic: ${topicLabel}`);
    if (areaLabel) lines.push(`Mission area: ${areaLabel}`);
    if (message.trim()) lines.push('', `Message: ${message.trim()}`);

    const text = lines.join('\n');
    setPreparedText(text);
    const url = `https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-[#202522] transition-colors placeholder:text-[#202522]/45 focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200'
        : 'border-[#12552A]/20 bg-[#F6F5EE]/55 focus:border-[#0AB51A] focus:ring-[#0AB51A]/20'
    }`;

  return (
    <div className="rounded-[26px] border border-[#12552A]/12 bg-white p-6 shadow-lg shadow-[#12552A]/6 sm:p-9">
      <h3 className="font-display text-2xl font-extrabold text-[#12552A]">
        {t.forms.contactTitle}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#202522]/75">
        {t.forms.noServerNote} ({t.common.founderName}: <strong>{t.common.founderPhone}</strong>)
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cf-name"
              className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
            >
              {t.forms.fullName}
            </label>
            <input
              id="cf-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder={t.forms.fullNamePh}
              className={inputClass(Boolean(errors.name))}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-phone"
              className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
            >
              {t.forms.phone}
            </label>
            <input
              id="cf-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder={t.forms.phonePh}
              className={inputClass(Boolean(errors.phone))}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cf-email"
              className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
            >
              {t.forms.emailOpt}
            </label>
            <input
              id="cf-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder={t.forms.emailPh}
              className={inputClass(Boolean(errors.email))}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-interest"
              className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
            >
              {t.forms.topic}
            </label>
            <select
              id="cf-interest"
              value={topicKey}
              onChange={(e) => setTopicKey(e.target.value as TopicKey)}
              className={inputClass()}
            >
              <option value="general">{t.forms.topics.general}</option>
              <option value="volunteer">{t.forms.topics.volunteer}</option>
              <option value="partner">{t.forms.topics.partner}</option>
              <option value="support">{t.forms.topics.support}</option>
              <option value="need">{t.forms.topics.need}</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="cf-area"
            className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
          >
            {t.forms.missionAreaOpt}
          </label>
          <select
            id="cf-area"
            value={areaKey}
            onChange={(e) => setAreaKey(e.target.value as MissionKey)}
            className={inputClass()}
          >
            <option value="">{t.forms.selectMissionArea}</option>
            <option value="hungry-relief">{t.missions.items['hungry-relief'].title}</option>
            <option value="social-welfare">{t.missions.items['social-welfare'].title}</option>
            <option value="healthcare">{t.missions.items.healthcare.title}</option>
            <option value="kidney-awareness">{t.missions.items['kidney-awareness'].title}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="cf-message"
            className="mb-1.5 block font-display text-xs font-bold text-[#12552A] uppercase"
          >
            {t.forms.message}
          </label>
          <textarea
            id="cf-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.forms.messagePh}
            className={inputClass()}
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#12552A] px-6 py-4 font-display text-sm font-bold text-white shadow-md shadow-[#12552A]/18 transition-all hover:bg-[#0AB51A] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12552A]"
        >
          <Send className="h-4 w-4" />
          <span>{t.forms.submitWhatsapp}</span>
        </button>

        {preparedText && (
          <div className="rounded-2xl border border-[#0AB51A]/35 bg-[#E8FFF4]/75 p-4 text-sm text-[#12552A]">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0A7E16]" />
              <div>
                <p className="font-bold">{t.forms.preparedTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#12552A]/85">
                  {t.forms.preparedDesc}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#12552A]/20 bg-white px-4 py-2 font-display text-xs font-bold text-[#12552A] transition-colors hover:bg-[#F6F5EE]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? t.common.copied : t.forms.copyMessage}</span>
              </button>
              <a
                href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#12552A]/20 bg-white px-4 py-2 font-display text-xs font-bold text-[#12552A] transition-colors hover:bg-[#F6F5EE]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>{t.common.founderPhone}</span>
              </a>
              <a
                href={`mailto:${FOUNDATION_INFO.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#12552A]/20 bg-white px-4 py-2 font-display text-xs font-bold text-[#12552A] transition-colors hover:bg-[#F6F5EE]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{FOUNDATION_INFO.email}</span>
              </a>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
