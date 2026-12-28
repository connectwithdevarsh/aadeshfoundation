import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, ShieldAlert, Stethoscope, Utensils } from 'lucide-react';
import { MISSION_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import type { MissionArea } from '../../types/foundation';

interface MissionCardProps {
  missionId: MissionArea['id'];
  variant?: 'light' | 'mint' | 'forest';
}

const iconMap: Record<MissionArea['id'], typeof Utensils> = {
  'hungry-relief': Utensils,
  'social-welfare': HeartPulse,
  healthcare: Stethoscope,
  'kidney-awareness': ShieldAlert,
};

export function MissionCard({ missionId, variant = 'light' }: MissionCardProps) {
  const { t } = useTranslation();
  const Icon = iconMap[missionId];
  const mission = t.missions.items[missionId];
  const media = MISSION_IMAGES[missionId];

  const surfaceClass =
    variant === 'forest'
      ? 'bg-gradient-to-b from-[#0D7575] to-[#084D4D] text-white border-[#0D6E6E]'
      : variant === 'mint'
        ? 'bg-[#E5F6EE] text-[#0D2622] border-[#0D6E6E]/12'
        : 'bg-white text-[#0D2622] border-[#0D6E6E]/12';

  return (
    <article
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0D6E6E]/10 ${surfaceClass}`}
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={media.src}
            alt={media.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0D6E6E] shadow-sm"
          >
            <Icon className="h-4.5 w-4.5" />
          </span>
        </div>

        <div className="p-6 pb-4">
          <span
            className={`inline-block rounded-full px-3 py-1 font-display text-[0.72rem] font-bold tracking-wide uppercase ${
              variant === 'forest'
                ? 'bg-white/15 text-[#F5B056]'
                : 'bg-[#E5F6EE] text-[#0D6E6E]'
            }`}
          >
            {mission.tagline}
          </span>

          <h3
            className={`mt-3 font-display text-xl font-extrabold tracking-[-0.02em] ${
              variant === 'forest' ? 'text-white' : 'text-[#0D2622]'
            }`}
          >
            {mission.title}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              variant === 'forest' ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
            }`}
          >
            {mission.description}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <Link
          to={`/our-work/${missionId}`}
          className={`inline-flex items-center gap-2 font-display text-sm font-bold underline decoration-2 underline-offset-4 transition-colors ${
            variant === 'forest'
              ? 'text-[#F5B056] decoration-[#F5B056]/55 hover:text-white'
              : 'text-[#0D6E6E] decoration-[#0D6E6E]/45 hover:text-[#074444]'
          }`}
        >
          <span>{t.common.learnMore}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
