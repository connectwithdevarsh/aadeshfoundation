import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import {
  buildUpiIntentUrl,
  OFFICIAL_UPI_QR_URI,
  sanitizeAmount,
  UPI_CONFIG,
} from '../../config/upiConfig';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface UpiDonationWidgetProps {
  initialCause?: string;
  compact?: boolean;
}

const SUGGESTED_AMOUNTS = [100, 500, 1500, 3000, 5000];

export function UpiDonationWidget({
  initialCause,
  compact = false,
}: UpiDonationWidgetProps) {
  const { t } = useTranslation();
  const causes = t.donation.causes;

  const [selectedCause, setSelectedCause] = useState<string>(
    initialCause || causes[0]
  );
  const [selectedAmount, setSelectedAmount] = useState<number | null>(500);
  const [customAmount, setCustomAmount] = useState('');
  const [upiCopied, setUpiCopied] = useState(false);
  const [attemptedApp, setAttemptedApp] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>(UPI_CONFIG.officialQrImage);

  useEffect(() => {
    if (initialCause) {
      setSelectedCause(initialCause);
    } else {
      setSelectedCause(causes[0]);
    }
  }, [initialCause, causes]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(OFFICIAL_UPI_QR_URI, {
      errorCorrectionLevel: 'H',
      margin: 4,
      width: 640,
      color: {
        dark: '#0B2414',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Retain static bundled QR PNG if runtime generation fails
      });
    return () => {
      active = false;
    };
  }, []);

  const trimmedCustom = customAmount.trim();
  const activeAmount = trimmedCustom ? trimmedCustom : selectedAmount;
  const validAmount = sanitizeAmount(activeAmount);
  const isCustomInvalid = Boolean(trimmedCustom && !validAmount);

  const intentUrl = buildUpiIntentUrl({
    amount: validAmount,
    note: `Aadesh Foundation - ${selectedCause}`,
  });

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_CONFIG.upiId);
      setUpiCopied(true);
      window.setTimeout(() => setUpiCopied(false), 3000);
    } catch {
      setUpiCopied(false);
    }
  };

  const handleUpiLaunch = (appName: string) => {
    if (isCustomInvalid) return;
    setAttemptedApp(appName);
  };

  const amountDisplay = validAmount
    ? Number(validAmount).toLocaleString('en-IN')
    : '---';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Interactive Cause + Amount + UPI App Controls */}
      <div className="rounded-[28px] border border-[#0D6E6E]/12 bg-white p-6 text-[#0D2622] shadow-xl sm:p-9 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E5F6EE] px-3.5 py-1 font-display text-xs font-bold text-[#0D6E6E]">
            <span className="h-2 w-2 rounded-full bg-[#F09837]" aria-hidden="true" />
            <span>{t.donation.upiCardTitle}</span>
          </span>
          <span className="font-display text-xs font-bold text-[#0D6E6E]">
            {t.common.regdLabel}
          </span>
        </div>

        {/* Localized Donation Tagline */}
        <blockquote className="mt-5 rounded-2xl border border-[#0D6E6E]/15 bg-[#F4FBF8] px-5 py-4">
          <p className="font-display text-sm leading-relaxed font-bold text-[#0D2622] sm:text-base">
            “{t.donation.flyerQuote}”
          </p>
        </blockquote>

        {/* Cause Selector */}
        <div className="mt-6">
          <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
            {t.donation.causeLabel}
          </p>
          <div
            role="radiogroup"
            aria-label={t.donation.causeLabel}
            className="mt-2.5 flex flex-wrap gap-2"
          >
            {causes.map((cause) => {
              const active = selectedCause === cause;
              return (
                <button
                  key={cause}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedCause(cause)}
                  className={`af-card-transition min-h-[40px] cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-bold active:scale-[0.98] ${
                    active ? 'af-chip-active' : 'af-chip-idle'
                  }`}
                >
                  {cause}
                </button>
              );
            })}
          </div>
        </div>

        {/* Amount Selector */}
        <div className="mt-6">
          <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
            {t.donation.amountLabel}
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {SUGGESTED_AMOUNTS.map((amt) => {
              const active = !trimmedCustom && selectedAmount === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`af-card-transition af-card-pressable min-h-[48px] cursor-pointer rounded-xl border py-3 font-display text-sm font-extrabold ${
                    active ? 'af-card-active' : 'af-card-idle'
                  }`}
                >
                  ₹{amt.toLocaleString('en-IN')}
                </button>
              );
            })}
          </div>

          <div className="mt-3.5">
            <label
              htmlFor="upi-custom-amount"
              className="mb-1.5 block text-xs font-semibold text-[#4D625E]"
            >
              {t.donation.customLabel}
            </label>
            <input
              id="upi-custom-amount"
              type="number"
              min="1"
              max="500000"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                if (e.target.value) setSelectedAmount(null);
              }}
              placeholder={t.donation.customPlaceholder}
              aria-invalid={isCustomInvalid}
              className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#0D2622] focus:bg-white focus:outline-none focus:ring-2 ${
                isCustomInvalid
                  ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200'
                  : 'border-[#0D6E6E]/20 bg-[#F6FAF8] focus:border-[#0D6E6E] focus:ring-[#0D6E6E]/20'
              }`}
            />
            {isCustomInvalid && (
              <p role="alert" className="mt-1 text-xs font-semibold text-red-700">
                {t.donation.invalidAmount}
              </p>
            )}
          </div>
        </div>

        {/* Official UPI ID & Copy Box */}
        <div className="mt-6 rounded-2xl border border-[#0D6E6E]/15 bg-[#F6FAF8] p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-[0.72rem] font-bold tracking-wider text-[#526360] uppercase">
                {t.donation.upiIdLabel}
              </p>
              <p className="mt-0.5 break-all font-display text-lg font-extrabold tracking-tight text-[#0D6E6E] sm:text-xl">
                {UPI_CONFIG.upiId}
              </p>
              <p className="mt-0.5 text-xs text-[#4D625E]">
                {t.donation.payeeLabel}: <strong>{UPI_CONFIG.payeeName}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyUpi}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-white px-4 py-2.5 font-display text-xs font-bold text-[#0D6E6E] shadow-xs transition-all hover:bg-[#E5F6EE] active:scale-[0.98]"
            >
              {upiCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0D6E6E]" />
                  <span>{t.donation.upiCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.donation.copyUpiBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Primary UPI Intent Action + App Buttons */}
        <div className="mt-6">
          {UPI_CONFIG.isUpiActive && !isCustomInvalid ? (
            <a
              href={intentUrl}
              onClick={() => handleUpiLaunch('UPI App')}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0D6E6E] px-6 py-3.5 font-display text-sm font-bold text-white shadow-md shadow-[#0D6E6E]/20 transition-all hover:bg-[#095555] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
            >
              <Smartphone className="h-4.5 w-4.5" />
              <span>
                {t.donation.donateViaUpiBtn}{' '}
                {validAmount ? `(₹${amountDisplay})` : ''}
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#0D6E6E]/40 px-6 py-3.5 font-display text-sm font-bold text-white"
            >
              <span>{t.donation.donateViaUpiBtn}</span>
            </button>
          )}

          <p className="mt-4 text-xs font-semibold text-[#4D625E]">
            {t.donation.appsHeading}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {UPI_CONFIG.supportedApps.map((app) => {
              const activeApp = attemptedApp === app;
              return (
                <a
                  key={app}
                  href={isCustomInvalid ? undefined : intentUrl}
                  onClick={(e) => {
                    if (isCustomInvalid) {
                      e.preventDefault();
                      return;
                    }
                    handleUpiLaunch(app);
                  }}
                  className={`af-card-transition inline-flex min-h-[44px] items-center justify-center rounded-xl border px-3 py-2.5 text-center font-display text-xs font-bold active:scale-[0.98] ${
                    activeApp ? 'af-chip-active' : 'af-chip-idle'
                  }`}
                >
                  {app}
                </a>
              );
            })}
          </div>

          {/* Desktop / Unsupported Browser Guidance Fallback */}
          {attemptedApp && (
            <div
              role="status"
              className="mt-4 rounded-2xl border border-[#0D6E6E]/30 bg-[#E5F6EE] p-4 text-xs leading-relaxed text-[#0D2622]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0D6E6E]" />
                <div>
                  <p className="font-display text-sm font-bold">
                    {t.donation.fallbackTitle.replace('{{amount}}', amountDisplay)} (
                    {attemptedApp})
                  </p>
                  <p className="mt-1 text-[#364D49]">
                    {t.donation.fallbackDesktop}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-display text-xs font-bold text-[#0D6E6E] shadow-xs"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>
                        {upiCopied ? t.donation.upiCopied : UPI_CONFIG.upiId}
                      </span>
                    </button>
                    <a
                      href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}?text=${encodeURIComponent(
                        `Hello Aadesh Foundation, I am contributing ₹${amountDisplay} via UPI (${UPI_CONFIG.upiId}) towards "${selectedCause}".`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0D6E6E] px-3.5 py-1.5 font-display text-xs font-bold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t.donation.whatsappConfirmPrompt}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Official Scannable QR Card + Instructions */}
      <div className="space-y-5 lg:col-span-5">
        <div className="rounded-[28px] border-2 border-[#0D6E6E]/25 bg-white p-6 text-center text-[#0D2622] shadow-xl sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/15 bg-[#E5F6EE] px-3.5 py-1 font-display text-xs font-bold text-[#0D6E6E]">
            <span className="h-2 w-2 rounded-full bg-[#F09837]" aria-hidden="true" />
            <span>{t.common.brandName}</span>
          </span>

          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#0D2622]">
            {t.donation.qrSectionTitle}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#4D625E]">
            {t.donation.qrScanSubtitle}
          </p>

          <div className="mx-auto mt-5 w-full max-w-[244px] rounded-2xl border-2 border-[#0D6E6E]/18 bg-white p-3.5 shadow-sm">
            <img
              src={qrDataUrl}
              alt={`${t.donation.qrSectionTitle} — ${UPI_CONFIG.payeeName} (${UPI_CONFIG.upiId})`}
              className="mx-auto block aspect-square h-auto w-full object-contain"
            />
          </div>

          <div className="mt-4">
            <p className="font-display text-sm font-extrabold text-[#0D6E6E]">
              {UPI_CONFIG.upiId}
            </p>
            <p className="mt-0.5 text-xs text-[#4D625E]">
              {UPI_CONFIG.payeeName} · {t.common.regdLabel}
            </p>
          </div>

          <div className="mt-4 flex justify-center">
            <a
              href={qrDataUrl}
              download="aadesh-foundation-upi-qr.png"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0D6E6E] px-5 py-2.5 font-display text-xs font-bold text-white shadow-xs transition-all hover:bg-[#095555] active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.donation.downloadQrBtn}</span>
            </a>
          </div>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="rounded-[24px] border border-[#0D6E6E]/12 bg-white p-6 text-[#0D2622] shadow-sm">
          <h3 className="font-display text-base font-extrabold text-[#0D2622]">
            {t.donation.instructionsTitle}
          </h3>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4D625E]">
            {t.donation.instructionsSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5F6EE] font-display text-[0.7rem] font-bold text-[#0D6E6E]">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          {compact && (
            <Link
              to="/donate"
              className="mt-5 inline-block font-display text-xs font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/45 underline-offset-4 hover:text-[#074444]"
            >
              {t.donation.fullDonatePageLink} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
