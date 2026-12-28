import { Link } from 'react-router-dom';
import { Droplets, HandHeart, Heart, HeartPulse, Utensils } from 'lucide-react';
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
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#0D6E6E]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0D6E6E]/10">
      <div>
        <div className="relative m-3 overflow-hidden rounded-[18px]">
          <div className="aspect-[16/11] w-full overflow-hidden">
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/25 px-3 py-1 font-display text-[0.72rem] font-bold text-white backdrop-blur-md">
            <Icon className="h-3.5 w-3.5" />
            <span>{campaign.category}</span>
          </span>
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F09837] text-white shadow-md"
          >
            <Heart className="h-4 w-4 fill-current" />
          </span>
        </div>

        <div className="px-6 pt-3 pb-4">
          <h3 className="font-display text-lg font-extrabold leading-snug text-[#0D2622]">
            {campaign.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4D625E]">
            {campaign.description}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <div className="border-t border-[#E6EFEC] pt-3.5">
          <p className="font-display text-[0.7rem] font-bold tracking-wide text-[#0D6E6E] uppercase">
            {campaign.statusLabel}
          </p>
          <p className="mt-0.5 text-xs text-[#526360]">
            {campaign.transparencyNote}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
          <Link
            to={`/campaigns/${campaign.id}`}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#0D6E6E]/20 bg-[#F6FAF8] px-4 py-2.5 font-display text-xs font-bold text-[#0D2622] transition-all hover:bg-[#E5F6EE] active:scale-[0.98]"
          >
            {t.common.learnMore}
          </Link>
          <Link
            to={`/donate?campaign=${encodeURIComponent(campaign.title)}`}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#0D6E6E] px-4 py-2.5 font-display text-xs font-bold text-white transition-all hover:bg-[#095555] active:scale-[0.98]"
          >
            {t.common.donateNow}
          </Link>
        </div>
      </div>
    </article>
  );
}
