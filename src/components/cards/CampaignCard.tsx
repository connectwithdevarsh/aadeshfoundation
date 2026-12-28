import { Link } from 'react-router-dom';
import { Droplets, HandHeart, Heart, HeartPulse, Utensils } from 'lucide-react';
import { CAMPAIGN_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface CampaignCardProps {
  campaignId: string;
  isActive?: boolean;
  onSelect?: () => void;
}

const iconById: Record<string, typeof Utensils> = {
  'sample-meal-drive': Utensils,
  'sample-health-camp': HeartPulse,
  'sample-kidney-screening': Droplets,
  'sample-welfare-kits': HandHeart,
};

export function CampaignCard({
  campaignId,
  isActive = false,
  onSelect,
}: CampaignCardProps) {
  const { t } = useTranslation();
  const campaign =
    t.campaigns.items.find((c) => c.id === campaignId) ?? t.campaigns.items[0];
  const media = CAMPAIGN_IMAGES[campaign.id] ?? CAMPAIGN_IMAGES['sample-meal-drive'];
  const Icon = iconById[campaign.id] ?? HandHeart;

  return (
    <article
      onClick={onSelect}
      className={`af-card-transition af-card-pressable group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border ${
        isActive ? 'af-card-active' : 'af-card-idle'
      } ${onSelect ? 'cursor-pointer' : ''}`}
    >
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
            className={`af-card-icon absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-colors duration-300 ${
              isActive ? 'bg-white text-[#0D6E6E]' : 'bg-[#F09837] text-white'
            }`}
          >
            <Heart className="h-4 w-4 fill-current" />
          </span>
        </div>

        <div className="px-6 pt-3 pb-4">
          <h3
            className={`af-card-title font-display text-lg font-extrabold leading-snug transition-colors duration-200 ${
              isActive ? 'text-white' : 'text-[#0D2622]'
            }`}
          >
            {campaign.title}
          </h3>
          <p
            className={`af-card-body mt-2 text-sm leading-relaxed transition-colors duration-200 ${
              isActive ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
            }`}
          >
            {campaign.description}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <div
          className={`border-t pt-3.5 transition-colors duration-200 ${
            isActive ? 'border-white/15' : 'border-[#E6EFEC]'
          }`}
        >
          <p
            className={`af-card-accent font-display text-[0.7rem] font-bold tracking-wide uppercase transition-colors duration-200 ${
              isActive ? 'text-[#F5B056]' : 'text-[#0D6E6E]'
            }`}
          >
            {campaign.statusLabel}
          </p>
          <p
            className={`af-card-body mt-0.5 text-xs transition-colors duration-200 ${
              isActive ? 'text-[#D8EFEA]' : 'text-[#526360]'
            }`}
          >
            {campaign.transparencyNote}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
          <Link
            to={`/campaigns/${campaign.id}`}
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex min-h-[42px] items-center justify-center rounded-full border px-4 py-2.5 font-display text-xs font-bold transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
              isActive
                ? 'border-white/30 bg-white/15 text-white hover:bg-white/25'
                : 'border-[#0D6E6E]/20 bg-[#F6FAF8] text-[#0D2622] hover:bg-[#E5F6EE]'
            }`}
          >
            {t.common.learnMore}
          </Link>
          <Link
            to={`/donate?campaign=${encodeURIComponent(campaign.title)}`}
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex min-h-[42px] items-center justify-center rounded-full px-4 py-2.5 font-display text-xs font-bold transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
              isActive
                ? 'bg-white text-[#074444] shadow-sm hover:bg-[#F5B056] hover:text-white'
                : 'bg-[#0D6E6E] text-white hover:bg-[#095555]'
            }`}
          >
            {t.common.donateNow}
          </Link>
        </div>
      </div>
    </article>
  );
}
