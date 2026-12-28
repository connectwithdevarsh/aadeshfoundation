import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  QrCode,
  Sparkles,
  X,
} from 'lucide-react';
import { UPI_CONFIG } from '../../config/upiConfig';
import {
  FOUNDATION_INFO,
  MISSION_IMAGES,
  ROADMAP_STEPS,
} from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import type { ModalType } from '../../types/foundation';

interface InfoModalsProps {
  modal: ModalType;
  onClose: () => void;
  onGoToContact: (
    interest: 'Volunteer' | 'Partner with us' | 'Support a cause',
    missionArea?: string
  ) => void;
}

const MISSION_KEYS = [
  'hungry-relief',
  'social-welfare',
  'healthcare',
  'kidney-awareness',
] as const;

export function InfoModals({
  modal,
  onClose,
  onGoToContact,
}: InfoModalsProps) {
  const { t, language } = useTranslation();

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modal, onClose]);

  const roadmapTitle =
    language === 'gu'
      ? 'અમારી સંપૂર્ણ વાર્તા અને 2026 રોડમેપ'
      : language === 'hi'
        ? 'हमारी पूरी कहानी और 2026 रोडमैप'
        : 'Our Full Story & Roadmap';

  const closeLabel =
    language === 'gu' ? 'મોડલ બંધ કરો' : language === 'hi' ? 'मॉडल बंद करें' : 'Close modal';

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#062E2E]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#0D6E6E]/15 bg-[#FBFDFC] p-6 text-[#0D2622] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0D6E6E]/15 bg-white text-[#0D6E6E] transition-colors hover:bg-[#E5F6EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* OFFICIAL UPI DONATION QUICK MODAL */}
            {modal.kind === 'donate' && (
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                  <Sparkles className="h-3.5 w-3.5 text-[#0D6E6E]" />
                  <span>{t.donation.eyebrow}</span>
                </span>
                <h2 className="mt-4 pr-10 font-display text-2xl font-extrabold text-[#0D6E6E] sm:text-3xl">
                  {modal.campaignTitle
                    ? `${t.common.donateNow}: ${modal.campaignTitle}`
                    : t.donation.headline}
                </h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-[#0D2622]/80">
                  {t.donation.subtitle}
                </p>

                <div className="mt-5 rounded-2xl border border-[#0D6E6E]/15 bg-white p-5">
                  <div className="flex items-start gap-3">
                    <QrCode className="mt-0.5 h-5 w-5 shrink-0 text-[#0D6E6E]" />
                    <div className="text-sm leading-relaxed text-[#0D2622]/80">
                      <p className="font-bold text-[#0D6E6E]">
                        {t.donation.upiIdLabel}: {UPI_CONFIG.upiId}
                      </p>
                      <p className="mt-1 text-xs">
                        {t.donation.qrScanSubtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/donate"
                    onClick={onClose}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-[#0D6E6E] px-5 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#095555]"
                  >
                    {t.donation.fullDonatePageLink}
                  </Link>
                  <a
                    href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#E5F6EE]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>{t.common.founderPhone}</span>
                  </a>
                </div>
              </div>
            )}

            {/* OUR FULL STORY & 2026 LAUNCH ROADMAP */}
            {modal.kind === 'story' && (
              <div>
                <span className="inline-block font-display text-xs font-bold tracking-[0.18em] text-[#0D6E6E] uppercase">
                  {roadmapTitle}
                </span>
                <h2 className="mt-2 pr-10 font-display text-2xl font-extrabold text-[#0D6E6E] sm:text-3xl">
                  {t.story.headlineLine1} {t.story.headlineLine2}
                </h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-[#0D2622]/82">
                  {t.story.belief}
                </p>

                <div className="mt-6 space-y-3">
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#0D6E6E] uppercase">
                    {t.common.launchBadge}
                  </h3>
                  {ROADMAP_STEPS.map((step) => (
                    <div
                      key={step.phase}
                      className="rounded-2xl border border-[#0D6E6E]/12 bg-white p-4"
                    >
                      <span className="inline-block rounded-full bg-[#E5F6EE] px-2.5 py-0.5 font-display text-[0.7rem] font-bold text-[#0D6E6E]">
                        {step.phase}
                      </span>
                      <h4 className="mt-1.5 font-display text-base font-bold text-[#0D6E6E]">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#0D2622]/78">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToContact('Volunteer');
                    }}
                    className="cursor-pointer rounded-full bg-[#0D6E6E] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#095555]"
                  >
                    {t.common.volunteerWithUs}
                  </button>
                  <Link
                    to="/about"
                    onClick={onClose}
                    className="rounded-full border border-[#0D6E6E]/20 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#E5F6EE]"
                  >
                    {t.common.ourFullStory}
                  </Link>
                </div>
              </div>
            )}

            {/* MISSION AREA DETAILS */}
            {modal.kind === 'mission' && (
              <div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={MISSION_IMAGES[modal.mission.id].src}
                    alt={MISSION_IMAGES[modal.mission.id].alt}
                    className="h-52 w-full object-cover"
                  />
                </div>
                <span className="mt-5 inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                  {t.missions.items[modal.mission.id].tagline}
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0D6E6E] sm:text-3xl">
                  {t.missions.items[modal.mission.id].title}
                </h2>
                <p className="mt-2.5 text-[0.98rem] leading-relaxed text-[#0D2622]/82">
                  {t.missions.items[modal.mission.id].description}
                </p>

                <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#0D6E6E]/12 bg-white p-5">
                  {t.missions.items[modal.mission.id].details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-[#0D2622]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D6E6E]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = t.missions.items[modal.mission.id].title;
                      onClose();
                      onGoToContact('Volunteer', title);
                    }}
                    className="cursor-pointer rounded-full bg-[#0D6E6E] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#095555]"
                  >
                    {t.missions.volunteerFor} {t.missions.items[modal.mission.id].title}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const title = t.missions.items[modal.mission.id].title;
                      onClose();
                      onGoToContact('Support a cause', title);
                    }}
                    className="cursor-pointer rounded-full border border-[#0D6E6E]/20 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#E5F6EE]"
                  >
                    {t.missions.supportCause}
                  </button>
                </div>
              </div>
            )}

            {/* SAMPLE CAMPAIGN DETAIL */}
            {modal.kind === 'campaign' && (
              <div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={modal.campaign.image}
                    alt={modal.campaign.imageAlt}
                    className="h-52 w-full object-cover"
                  />
                </div>
                <span className="mt-5 inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                  {modal.campaign.statusLabel}
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {modal.campaign.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0D2622]/80">
                  {modal.campaign.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/campaigns/${modal.campaign.id}`}
                    onClick={onClose}
                    className="rounded-full bg-[#0D6E6E] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#095555]"
                  >
                    {t.campaigns.exploreBtn}
                  </Link>
                  <a
                    href={`https://wa.me/${FOUNDATION_INFO.founderWhatsappNumber}?text=${encodeURIComponent(
                      `Hello ${t.common.brandName}, I would like to learn more about ${modal.campaign.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#E5F6EE]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0D6E6E]" />
                    <span>{t.common.chatWhatsapp}</span>
                  </a>
                </div>
              </div>
            )}

            {/* 2026 VISION PREVIEW MODAL (Hero video-style card) */}
            {modal.kind === 'preview' && (
              <div>
                <span className="inline-block rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                  {t.hero.badge}
                </span>
                <h2 className="mt-3 pr-10 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {t.common.tagline}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0D2622]/80">
                  {t.hero.subtitle}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {MISSION_KEYS.map((key) => {
                    const area = t.missions.items[key];
                    return (
                      <Link
                        key={key}
                        to={`/our-work/${key}`}
                        onClick={onClose}
                        className="af-card-transition af-card-idle af-card-pressable rounded-2xl border p-4"
                      >
                        <h3 className="af-card-title font-display text-base font-bold text-[#0D6E6E] transition-colors">
                          {area.title}
                        </h3>
                        <p className="af-card-body mt-1 text-xs leading-relaxed text-[#0D2622]/75 transition-colors">
                          {area.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToContact('Volunteer');
                    }}
                    className="cursor-pointer rounded-full bg-[#0D6E6E] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#095555]"
                  >
                    {t.common.getInvolved}
                  </button>
                  <Link
                    to="/donate"
                    onClick={onClose}
                    className="rounded-full border border-[#0D6E6E]/20 bg-white px-5 py-3 font-display text-sm font-bold text-[#0D6E6E] hover:bg-[#E5F6EE]"
                  >
                    {t.common.donateNow}
                  </Link>
                </div>
              </div>
            )}

            {/* PRIVACY POLICY & TERMS MODALS */}
            {modal.kind === 'legal' && (
              <div>
                <span className="inline-block font-display text-xs font-bold tracking-[0.18em] text-[#0D6E6E] uppercase">
                  {t.legal.draftBadge}
                </span>
                <h2 className="mt-2 pr-10 font-display text-2xl font-extrabold text-[#0D6E6E]">
                  {modal.doc === 'privacy' ? t.legal.privacyTitle : t.legal.termsTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#0D2622]/80">
                  {modal.doc === 'privacy' ? t.legal.privacySubtitle : t.legal.termsSubtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#0D2622]/80">
                  {t.legal.draftNotice}
                </p>
                <div className="mt-5">
                  <Link
                    to={modal.doc === 'privacy' ? '/privacy' : '/terms'}
                    onClick={onClose}
                    className="inline-flex rounded-full bg-[#0D6E6E] px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-[#095555]"
                  >
                    {t.common.learnMore}
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
