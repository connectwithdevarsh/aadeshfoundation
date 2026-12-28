import { IMPACT_GALLERY_MEDIA } from '../../data/foundationData';
import { useTranslation } from '../../i18n';
import type { GalleryImage } from '../../types/foundation';
import { ActionPillButton } from '../common/ActionPillButton';
import { ImageGallery } from '../common/ImageGallery';
import { SectionReveal } from '../common/SectionReveal';

export function HomepageGallerySection() {
  const { t } = useTranslation();

  const images: GalleryImage[] = IMPACT_GALLERY_MEDIA.map((item, idx) => ({
    id: item.id,
    src: item.src,
    alt: item.alt,
    caption: t.gallery.captions[idx] ?? item.alt,
  }));

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionReveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-[#0A7E16] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0AB51A]" aria-hidden="true" />
              <span>{t.gallery.eyebrow}</span>
            </span>
            <h2 className="mt-2 font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#12552A] sm:text-[2.55rem]">
              {t.gallery.title}
            </h2>
            <p className="mt-2.5 text-[0.98rem] text-[#202522]/76">
              {t.gallery.subtitle}
            </p>
          </div>
          <ActionPillButton to="/impact" variant="forest">
            {t.gallery.viewImpactLink}
          </ActionPillButton>
        </SectionReveal>

        <div className="mt-8">
          <ImageGallery images={images} columns={3} />
        </div>
      </div>
    </section>
  );
}
