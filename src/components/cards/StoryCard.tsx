import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { STORY_IMAGES } from '../../data/foundationData';
import { useTranslation } from '../../i18n';

interface StoryCardProps {
  storyId: string;
}

export function StoryCard({ storyId }: StoryCardProps) {
  const { t } = useTranslation();
  const story =
    t.stories.items.find((s) => s.id === storyId) ?? t.stories.items[0];
  const media =
    STORY_IMAGES[story.id] ?? STORY_IMAGES['sprout-philosophy-2026'];

  return (
    <article className="af-card-transition af-card-idle af-card-pressable group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={media.src}
            alt={media.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="af-card-badge absolute top-3.5 left-3.5 rounded-full bg-[#0D6E6E]/90 px-3 py-1 font-display text-[0.7rem] font-bold text-[#F5B056] backdrop-blur-xs">
            {story.category}
          </span>
        </div>

        <div className="p-6 pb-4">
          <div className="af-card-body flex flex-wrap items-center justify-between gap-2 text-xs text-[#526360] transition-colors">
            <span className="af-card-accent font-semibold text-[#0D6E6E] transition-colors">
              {story.label}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {story.readTime}
            </span>
          </div>

          <h3 className="af-card-title mt-3 font-display text-lg font-extrabold leading-snug text-[#0D2622] transition-colors">
            {story.title}
          </h3>
          <p className="af-card-body mt-2 text-sm leading-relaxed text-[#4D625E] transition-colors">
            {story.excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <Link
          to={`/stories/${story.id}`}
          className="af-card-accent inline-flex items-center gap-2 rounded-lg font-display text-sm font-bold text-[#0D6E6E] underline decoration-[#0D6E6E]/45 decoration-2 underline-offset-4 transition-colors hover:text-[#074444] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
        >
          <span>{t.stories.readShort}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
