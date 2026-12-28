import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, ShieldAlert, Stethoscope, Utensils } from 'lucide-react';
import { MISSION_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import type { MissionArea } from '../../types/foundation';

interface MissionCardProps {
  missionId: MissionArea['id'];
  variant?: 'light' | 'mint' | 'forest';
  isActive?: boolean;
  onActivate?: () => void;
}

const iconMap: Record<MissionArea['id'], typeof Utensils> = {
  'hungry-relief': Utensils,
  'social-welfare': HeartPulse,
  healthcare: Stethoscope,
  'kidney-awareness': ShieldAlert,
};

export function MissionCard({
  missionId,
  variant = 'light',
  isActive,
  onActivate,
}: MissionCardProps) {
  const { t } = useTranslation();
  const Icon = iconMap[missionId];
  const mission = t.missions.items[missionId];
  const media = MISSION_IMAGES[missionId];
  const activeState = isActive !== undefined ? isActive : variant === 'forest';

  const surfaceClass = activeState
    ? 'af-card-active'
    : variant === 'mint'
      ? 'af-card-mint'
      : 'af-card-idle';

  return (
    <article
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onActivate?.();
      }}
      onFocus={() => onActivate?.()}
      className={`af-card-transition af-card-pressable group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border ${surfaceClass}`}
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
            className="af-card-icon absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0D6E6E] shadow-sm transition-all duration-300"
          >
            <Icon className="h-4.5 w-4.5" />
          </span>
        </div>

        <div className="p-6 pb-4">
          <span
            className={`af-card-badge inline-block rounded-full border border-transparent px-3 py-1 font-display text-[0.72rem] font-bold tracking-wide uppercase transition-colors duration-200 ${
              activeState
                ? 'bg-white/15 text-[#F5B056]'
                : 'bg-[#E5F6EE] text-[#0D6E6E]'
            }`}
          >
            {mission.tagline}
          </span>

          <h3
            className={`af-card-title mt-3 font-display text-xl font-extrabold tracking-[-0.02em] transition-colors duration-200 ${
              activeState ? 'text-white' : 'text-[#0D2622]'
            }`}
          >
            {mission.title}
          </h3>

          <p
            className={`af-card-body mt-2 text-sm leading-relaxed transition-colors duration-200 ${
              activeState ? 'text-[#D8EFEA]' : 'text-[#4D625E]'
            }`}
          >
            {mission.description}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <Link
          to={`/our-work/${missionId}`}
          onClick={() => onActivate?.()}
          className={`af-card-accent inline-flex items-center gap-2 rounded-lg font-display text-sm font-bold underline decoration-2 underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E] ${
            activeState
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
