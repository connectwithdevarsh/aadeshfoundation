import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { FOUNDATION_INFO, SOCIAL_PLACEHOLDERS } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import { BrandLogo } from '../common/BrandLogo';

export function PublicFooter() {
  const { t } = useTranslation();
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <footer className="relative overflow-hidden bg-[#12552A] pt-16 pb-8 text-white sm:pt-20">
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Verified Registration */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              to="/"
              className="group inline-block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandLogo variant="on-dark" showTagline size="md" />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E8FFF4]/85">
              {t.footer.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-display text-xs font-bold text-[#E2F72F]">
                {t.common.regdLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-display text-xs font-semibold text-[#E8FFF4]">
                <Clock className="h-3.5 w-3.5" />
                <span>{t.common.founderLine}</span>
              </span>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.16em] text-[#E8FFF4]/65 uppercase">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.ourWork}
                </Link>
              </li>
              <li>
                <Link to="/campaigns" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.campaigns}
                </Link>
              </li>
              <li>
                <Link to="/impact" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.ourImpact}
                </Link>
              </li>
              <li>
                <Link to="/stories" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.stories}
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.16em] text-[#E8FFF4]/65 uppercase">
              {t.footer.involve}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/get-involved"
                  className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]"
                >
                  {t.nav.getInvolved}
                </Link>
              </li>
              <li>
                <Link
                  to="/volunteer"
                  className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]"
                >
                  {t.common.volunteerWithUs}
                </Link>
              </li>
              <li>
                <Link
                  to="/partner"
                  className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]"
                >
                  {t.common.partnerWithUs}
                </Link>
              </li>
              <li>
                <Link
                  to="/donate"
                  className="font-semibold text-[#E2F72F] transition-colors hover:text-white"
                >
                  {t.nav.donateNow} (UPI)
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#E8FFF4]/90 transition-colors hover:text-[#E2F72F]">
                  {t.common.contactUs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details + Social Placeholders */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.16em] text-[#E8FFF4]/65 uppercase">
              {t.footer.connect}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#E8FFF4]/90">
              <p className="font-display font-bold text-white">
                {FOUNDATION_INFO.founderName}
              </p>
              <p>
                <a
                  href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}?text=${encodeURIComponent(
                    'Hello Aadesh Foundation, I would like to connect.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#E2F72F]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{FOUNDATION_INFO.founderPhoneDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${FOUNDATION_INFO.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#E2F72F]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{FOUNDATION_INFO.email}</span>
                </a>
              </p>
              <p className="pt-1 text-xs text-[#E8FFF4]/75">
                {FOUNDATION_INFO.contactPerson}:{' '}
                <a
                  href={`tel:${FOUNDATION_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#E8FFF4] hover:text-[#E2F72F]"
                >
                  <Phone className="h-3 w-3" />
                  <span>{FOUNDATION_INFO.phoneDisplay}</span>
                </a>
              </p>
            </div>

            <div className="mt-5">
              <p className="text-[0.72rem] font-semibold tracking-wider text-[#E8FFF4]/60 uppercase">
                {t.footer.socialPlaceholderLabel}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SOCIAL_PLACEHOLDERS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() =>
                      setSocialNotice(`${item.label}: ${t.footer.socialPlaceholderMsg}`)
                    }
                    className="cursor-pointer rounded-full border border-white/20 bg-white/8 px-2.5 py-1 text-xs font-medium text-[#E8FFF4]/85 transition-colors hover:border-[#E2F72F]/60 hover:text-[#E2F72F]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p role="status" className="mt-2 text-xs text-[#E2F72F]">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Giant Subtle Editorial Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-12 overflow-hidden border-t border-white/12 pt-8 select-none"
        >
          <p className="text-center font-display text-[clamp(2.4rem,9vw,6.8rem)] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-white/[0.08]">
            Aadesh Foundation
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#E8FFF4]/72 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
