import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, PhoneCall, Send } from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface VolunteerFormProps {
  defaultArea?: string;
}

interface VolunteerErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
}

type MissionAreaKey = 'hungry-relief' | 'social-welfare' | 'healthcare' | 'kidney-awareness';

function normalizeAreaKey(raw?: string): MissionAreaKey {
  if (!raw) return 'hungry-relief';
  const low = raw.toLowerCase();
  if (low.includes('welfare')) return 'social-welfare';
  if (low.includes('health')) return 'healthcare';
  if (low.includes('kidney')) return 'kidney-awareness';
  return 'hungry-relief';
}

export function VolunteerForm({ defaultArea = 'hungry-relief' }: VolunteerFormProps) {
  const { t } = useTranslation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [areaKey, setAreaKey] = useState<MissionAreaKey>(() => normalizeAreaKey(defaultArea));
  const [skills, setSkills] = useState('');
  const [availIndex, setAvailIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<VolunteerErrors>({});
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultArea) setAreaKey(normalizeAreaKey(defaultArea));
  }, [defaultArea]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    const nextErrors: VolunteerErrors = {};
    if (!fullName.trim()) nextErrors.fullName = t.forms.errors.name;
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = t.forms.errors.phone;
    }
    if (!city.trim()) nextErrors.city = t.forms.errors.city;
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.forms.errors.email;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedArea = t.missions.items[areaKey].title;
    const selectedAvail = t.forms.availOptions[availIndex] ?? t.forms.availOptions[0];

    const lines = [
      `Hello ${t.common.brandName} (${t.common.regdLabel}), I would like to volunteer.`,
      '',
      `Full Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `City: ${city.trim()}`,
    ];
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    lines.push(`Area of Interest: ${selectedArea}`);
    lines.push(`Availability: ${selectedAvail}`);
    if (skills.trim()) lines.push(`Skills: ${skills.trim()}`);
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
    `w-full rounded-xl border px-4 py-3 text-sm text-[#0D2622] transition-colors placeholder:text-[#0D2622]/45 focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200'
        : 'border-[#0D6E6E]/20 bg-[#F6FAF8]/55 focus:border-[#0D6E6E] focus:ring-[#0D6E6E]/20'
    }`;

  return (
    <div className="rounded-[26px] border border-[#0D6E6E]/12 bg-white p-6 shadow-lg shadow-[#0D6E6E]/6 sm:p-9">
      <h3 className="font-display text-2xl font-extrabold text-[#0D6E6E]">
        {t.forms.volunteerTitle}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#0D2622]/75">
        {t.forms.noServerNote} ({t.common.founderName}: <strong>{t.common.founderPhone}</strong>)
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vf-name"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.fullName}
            </label>
            <input
              id="vf-name"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
              }}
              placeholder={t.forms.fullNamePh}
              className={inputClass(Boolean(errors.fullName))}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="vf-email"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.emailOpt}
            </label>
            <input
              id="vf-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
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
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vf-phone"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.phone}
            </label>
            <input
              id="vf-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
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

          <div>
            <label
              htmlFor="vf-city"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.city}
            </label>
            <input
              id="vf-city"
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (errors.city) setErrors((p) => ({ ...p, city: undefined }));
              }}
              placeholder={t.forms.cityPh}
              className={inputClass(Boolean(errors.city))}
              aria-invalid={Boolean(errors.city)}
            />
            {errors.city && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.city}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vf-area"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.areaInterest}
            </label>
            <select
              id="vf-area"
              value={areaKey}
              onChange={(e) => setAreaKey(e.target.value as MissionAreaKey)}
              className={inputClass()}
            >
              <option value="hungry-relief">{t.missions.items['hungry-relief'].title}</option>
              <option value="social-welfare">{t.missions.items['social-welfare'].title}</option>
              <option value="healthcare">{t.missions.items.healthcare.title}</option>
              <option value="kidney-awareness">{t.missions.items['kidney-awareness'].title}</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="vf-availability"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.availability}
            </label>
            <select
              id="vf-availability"
              value={availIndex}
              onChange={(e) => setAvailIndex(Number(e.target.value))}
              className={inputClass()}
            >
              {t.forms.availOptions.map((opt, idx) => (
                <option key={idx} value={idx}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="vf-skills"
            className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
          >
            {t.forms.skills}
          </label>
          <input
            id="vf-skills"
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder={t.forms.skillsPh}
            className={inputClass()}
          />
        </div>

        <div>
          <label
            htmlFor="vf-message"
            className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
          >
            {t.forms.message}
          </label>
          <textarea
            id="vf-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.forms.messagePh}
            className={inputClass()}
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0D6E6E] px-6 py-4 font-display text-sm font-bold text-white shadow-md shadow-[#0D6E6E]/18 transition-all hover:bg-[#095555] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
        >
          <Send className="h-4 w-4" />
          <span>{t.forms.submitVolunteer}</span>
        </button>

        {preparedText && (
          <div className="rounded-2xl border border-[#0D6E6E]/35 bg-[#E5F6EE]/75 p-4 text-sm text-[#0D6E6E]">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D6E6E]" />
              <div>
                <p className="font-bold">{t.forms.preparedTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#0D6E6E]/85">
                  {t.forms.preparedDesc}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0D6E6E]/20 bg-white px-4 py-2 font-display text-xs font-bold text-[#0D6E6E] transition-colors hover:bg-[#F6FAF8]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? t.common.copied : t.forms.copyMessage}</span>
              </button>
              <a
                href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0D6E6E]/20 bg-white px-4 py-2 font-display text-xs font-bold text-[#0D6E6E] transition-colors hover:bg-[#F6FAF8]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>{t.common.founderPhone}</span>
              </a>
              <a
                href={`mailto:${FOUNDATION_INFO.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0D6E6E]/20 bg-white px-4 py-2 font-display text-xs font-bold text-[#0D6E6E] transition-colors hover:bg-[#F6FAF8]"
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
