import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Share2 } from 'lucide-react';
import { IMPACT_GALLERY_MEDIA, STORY_IMAGES } from '../data/foundationData';
import { useTranslation } from '../i18n';
import type { GalleryImage } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { ActionPillButton } from '../components/common/ActionPillButton';
import { ImageGallery } from '../components/common/ImageGallery';
import { CTASection } from '../components/common/CTASection';

export function StoryDetailPage() {
  const { storyId } = useParams();
  const { t, language } = useTranslation();
  const [shareNote, setShareNote] = useState('');

  const story = t.stories.items.find((s) => s.id === storyId);

  if (!story) {
    return (
      <div className="mx-auto max-w-[900px] px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#12552A]">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-[#202522]/75">{t.stories.subtitle}</p>
        <div className="mt-6 flex justify-center">
          <ActionPillButton to="/stories" variant="forest">
            {t.stories.backToStories}
          </ActionPillButton>
        </div>
      </div>
    );
  }

  const img =
    STORY_IMAGES[story.id] ?? STORY_IMAGES['sprout-philosophy-2026'];

  const gallery: GalleryImage[] = [
    { id: `${story.id}-1`, src: img.src, alt: img.alt, caption: story.title },
    ...IMPACT_GALLERY_MEDIA.slice(0, 2).map((item, idx) => ({
      id: `${story.id}-${item.id}`,
      src: item.src,
      alt: item.alt,
      caption: t.gallery.captions[idx] ?? item.alt,
    })),
  ];

  const shareBtnLabel =
    language === 'gu'
      ? 'વાર્તા શેર કરો'
      : language === 'hi'
        ? 'कहानी साझा करें'
        : 'Share Story';

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${story.title} — ${t.common.brandName}`,
          text: story.excerpt,
          url: window.location.href,
        });
        setShareNote(t.common.copied);
      } else {
        await navigator.clipboard.writeText(
          `${story.title} — ${t.common.brandName}\n${window.location.href}`
        );
        setShareNote(t.common.copied);
      }
    } catch {
      setShareNote(`${t.common.founderName}: ${t.common.founderPhone}`);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow={`${story.category} · ${story.label}`}
        title={story.title}
        subtitle={story.excerpt}
        surface="forest"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.stories, href: '/stories' },
          { label: story.category },
        ]}
        image={img.src}
        imageAlt={img.alt}
        actions={
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E2F72F] px-5 py-2.5 font-display text-sm font-bold text-[#202522] hover:bg-[#eafc57]"
          >
            <Share2 className="h-4 w-4" />
            <span>{shareBtnLabel}</span>
          </button>
        }
      />

      {shareNote && (
        <div className="bg-[#0AB51A] px-5 py-2.5 text-center text-xs font-bold text-white">
          {shareNote}
        </div>
      )}

      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#12552A]/12 pb-5 text-sm text-[#202522]/70">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 font-display font-bold text-[#12552A] hover:text-[#0AB51A]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.stories.backToStories}</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
              <Clock className="h-3.5 w-3.5 text-[#0AB51A]" />
              {story.readTime} · {story.label}
            </span>
          </div>

          <div className="space-y-6 text-[1.06rem] leading-[1.82] text-[#202522]/86">
            {story.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Photo Section */}
          <div className="mt-12">
            <h2 className="mb-4 font-display text-xl font-extrabold text-[#12552A]">
              {t.gallery.eyebrow}
            </h2>
            <ImageGallery images={gallery} columns={2} />
          </div>

          {/* Related Mission Callout */}
          <div className="mt-12 flex flex-col justify-between gap-5 rounded-[24px] border border-[#12552A]/15 bg-[#E8FFF4] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xs font-bold tracking-wider text-[#0A7E16] uppercase">
                {t.stories.relatedMissionLabel}
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-[#12552A]">
                {story.relatedMissionTitle}
              </h3>
            </div>
            <ActionPillButton
              to={`/our-work/${story.relatedMissionId}`}
              variant="forest"
            >
              {t.stories.exploreMission} {story.relatedMissionTitle}
            </ActionPillButton>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[#12552A]/12 pt-6">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#12552A] hover:text-[#0AB51A]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.stories.backToStories}</span>
            </Link>
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#12552A] hover:text-[#0AB51A]"
            >
              <span>{t.common.getInvolved}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>

      <CTASection
        title={t.closing.headlineLine1}
        description={t.closing.subtitle}
        primaryLabel={t.common.volunteerWithUs}
        primaryTo="/volunteer"
        secondaryLabel={t.common.donateNow}
        secondaryTo="/donate"
      />
    </div>
  );
}
