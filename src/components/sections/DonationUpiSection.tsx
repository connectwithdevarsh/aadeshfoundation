import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../i18n';
import { SectionReveal } from '../common/SectionReveal';
import { UpiDonationWidget } from '../donation/UpiDonationWidget';

export function DonationUpiSection() {
  const { t } = useTranslation();

  return (
    <section
      id="donate-upi"
      className="bg-gradient-to-br from-[#084D4D] via-[#0D6E6E] to-[#0A5A5A] py-16 text-white sm:py-22"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block font-display text-xs font-bold tracking-[0.2em] text-[#F5B056] uppercase">
              {t.donation.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-[2.05rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-white sm:text-[2.7rem]">
              {t.donation.headline}
            </h2>
          </div>

          <Link
            to="/donate"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 bg-white/10 px-5 py-2.5 font-display text-xs font-bold text-[#F5B056] transition-colors hover:bg-white/20 md:self-auto"
          >
            <span>{t.donation.fullDonatePageLink}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionReveal>

        <div className="mt-9">
          <UpiDonationWidget compact />
        </div>
      </div>
    </section>
  );
}
