import { Link } from 'react-router-dom';
import logoSrc from '../assets/aadesh-logo.png';
import { useTranslation } from '../i18n';
import { ActionPillButton } from '../components/common/ActionPillButton';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E8FFF4] p-3 ring-1 ring-[#12552A]/12">
          <img
            src={logoSrc}
            alt={t.common.brandName}
            className="h-full w-full object-contain"
          />
        </div>
        <span className="font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
          {t.notFound.eyebrow}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[#12552A] sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-base text-[#202522]/78">
          {t.notFound.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <ActionPillButton to="/" variant="forest">
            {t.common.backHome}
          </ActionPillButton>
          <Link
            to="/our-work"
            className="rounded-full border border-[#12552A]/25 bg-white px-5 py-3 font-display text-sm font-bold text-[#12552A] hover:bg-[#E8FFF4]"
          >
            {t.nav.ourWork}
          </Link>
        </div>
      </div>
    </section>
  );
}
