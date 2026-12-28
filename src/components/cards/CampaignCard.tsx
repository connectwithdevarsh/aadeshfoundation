import { Link } from 'react-router-dom';
import { Droplets, HandHeart, HeartPulse, Utensils } from 'lucide-react';
import { CAMPAIGN_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface CampaignCardProps {
  campaignId: string;
}

const iconById: Record<string, typeof Utensils> = {
  'sample-meal-drive': Utensils,
  'sample-health-camp': HeartPulse,
  'sample-kidney-screening': Droplets,
  'sample-welfare-kits': HandHeart,
};

export function CampaignCard({ campaignId }: CampaignCardProps) {
  const { t } = useTranslation();
  const campaign =
    t.campaigns.items.find((c) => c.id === campaignId) ?? t.campaigns.items[0];
  const media = CAMPAIGN_IMAGES[campaign.id] ?? CAMPAIGN_IMAGES['sample-meal-drive'];
  const Icon = iconById[campaign.id] ?? HandHeart;

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#12552A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12552A]/10">
      <div>
        <div className="relative aspect-[16/11] w-full overflow-hidden">
          <img
            src={media.src}
            alt={media.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12552A]/85 via-transparent to-black/10"
          />
          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E2F72F] text-[#202522] shadow-xs"
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <span className="font-display text-2xl font-extrabold tracking-[-0.02em] text-white drop-shadow-xs">
              {campaign.category}
            </span>
          </div>
        </div>

        <div className="p-6 pb-4">
          <h3 className="font-display text-lg font-bold leading-snug text-[#12552A]">
            {campaign.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#202522]/78">
            {campaign.description}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <div className="rounded-xl border border-[#12552A]/10 bg-[#F6F5EE] px-3.5 py-2.5">
          <p className="font-display text-[0.72rem] font-bold tracking-wide text-[#12552A] uppercase">
            {campaign.statusLabel}
          </p>
          <p className="mt-0.5 text-xs text-[#202522]/68">
            {campaign.transparencyNote}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to={`/campaigns/${campaign.id}`}
            className="inline-flex items-center justify-center rounded-full border border-[#12552A]/20 bg-[#E8FFF4]/70 px-4 py-2.5 font-display text-xs font-bold text-[#12552A] transition-colors hover:bg-[#E8FFF4]"
          >
            {t.common.learnMore}
          </Link>
          <Link
            to={`/donate?campaign=${encodeURIComponent(campaign.title)}`}
            className="inline-flex items-center justify-center rounded-full bg-[#12552A] px-4 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#0AB51A]"
          >
            {t.common.donateNow}
          </Link>
        </div>
      </div>
    </article>
  );
}
