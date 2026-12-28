import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, PhoneCall, Send } from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface PartnershipFormProps {
  selectedPartnerIndex?: number;
  onPartnerTypeChange?: (index: number) => void;
}

interface PartnershipErrors {
  organization?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
}

export function PartnershipForm({
  selectedPartnerIndex,
  onPartnerTypeChange,
}: PartnershipFormProps = {}) {
  const { t } = useTranslation();
  const [organization, setOrganization] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [partnerIndex, setPartnerIndex] = useState(selectedPartnerIndex ?? 0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<PartnershipErrors>({});
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPartnerIndex !== undefined) {
      setPartnerIndex(selectedPartnerIndex);
    }
  }, [selectedPartnerIndex]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    const nextErrors: PartnershipErrors = {};
    if (!organization.trim()) {
      nextErrors.organization = t.forms.errors.org;
    }
    if (!contactPerson.trim()) {
      nextErrors.contactPerson = t.forms.errors.contactPerson;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = t.forms.errors.phone;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.forms.errors.email;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const partnerLabel = t.forms.partnerOptions[partnerIndex] ?? t.forms.partnerOptions[0];

    const lines = [
      `Hello ${t.common.brandName} (${t.common.regdLabel}), we would like to explore a partnership.`,
      '',
      `Organization: ${organization.trim()}`,
      `Contact Person: ${contactPerson.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    lines.push(`Partnership Type: ${partnerLabel}`);
    if (message.trim()) lines.push('', `Proposal / Notes: ${message.trim()}`);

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
        {t.forms.partnerTitle}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#0D2622]/75">
        {t.forms.noServerNote} ({t.common.founderName}: <strong>{t.common.founderPhone}</strong>)
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pf-org"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.orgName}
            </label>
            <input
              id="pf-org"
              type="text"
              value={organization}
              onChange={(e) => {
                setOrganization(e.target.value);
                if (errors.organization)
                  setErrors((p) => ({ ...p, organization: undefined }));
              }}
              placeholder={t.forms.orgPh}
              className={inputClass(Boolean(errors.organization))}
              aria-invalid={Boolean(errors.organization)}
            />
            {errors.organization && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.organization}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pf-contact"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.contactPerson}
            </label>
            <input
              id="pf-contact"
              type="text"
              value={contactPerson}
              onChange={(e) => {
                setContactPerson(e.target.value);
                if (errors.contactPerson)
                  setErrors((p) => ({ ...p, contactPerson: undefined }));
              }}
              placeholder={t.forms.fullNamePh}
              className={inputClass(Boolean(errors.contactPerson))}
              aria-invalid={Boolean(errors.contactPerson)}
            />
            {errors.contactPerson && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.contactPerson}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pf-phone"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.phone}
            </label>
            <input
              id="pf-phone"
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
              htmlFor="pf-email"
              className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
            >
              {t.forms.emailOpt}
            </label>
            <input
              id="pf-email"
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

        <div>
          <label
            htmlFor="pf-type"
            className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
          >
            {t.forms.partnerType}
          </label>
          <select
            id="pf-type"
            value={partnerIndex}
            onChange={(e) => {
              const next = Number(e.target.value);
              setPartnerIndex(next);
              onPartnerTypeChange?.(next);
            }}
            className={inputClass()}
          >
            {t.forms.partnerOptions.map((opt, idx) => (
              <option key={idx} value={idx}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="pf-message"
            className="mb-1.5 block font-display text-xs font-bold text-[#0D6E6E] uppercase"
          >
            {t.forms.message}
          </label>
          <textarea
            id="pf-message"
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
          <span>{t.forms.submitPartner}</span>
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
