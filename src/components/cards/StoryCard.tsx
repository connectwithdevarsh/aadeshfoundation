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
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#12552A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12552A]/10">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={media.src}
            alt={media.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3.5 left-3.5 rounded-full bg-[#12552A]/90 px-3 py-1 font-display text-[0.7rem] font-bold text-[#E2F72F] backdrop-blur-xs">
            {story.category}
          </span>
        </div>

        <div className="p-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#202522]/65">
            <span className="font-semibold text-[#12552A]">{story.label}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {story.readTime}
            </span>
          </div>

          <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#12552A]">
            {story.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#202522]/78">
            {story.excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 pt-2 pb-6">
        <Link
          to={`/stories/${story.id}`}
          className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] underline decoration-[#0AB51A]/50 decoration-2 underline-offset-4 transition-colors hover:text-[#0A7E16]"
        >
          <span>{t.stories.readShort}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
