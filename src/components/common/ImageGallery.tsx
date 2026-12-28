import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryImage } from '../../types/foundation';
import { StaggerContainer, StaggerItem } from './SectionReveal';

interface ImageGalleryProps {
  images: GalleryImage[];
  columns?: 2 | 3;
}

export function ImageGallery({ images, columns = 3 }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const selected =
    selectedIndex !== null && images[selectedIndex] ? images[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, images.length]);

  const gridCols =
    columns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <>
      <StaggerContainer className={`grid gap-5 ${gridCols}`}>
        {images.map((item, idx) => (
          <StaggerItem key={item.id}>
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Open photo: ${item.caption}`}
              className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[22px] border border-[#0D6E6E]/10 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] active:scale-[0.99]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0D6E6E] opacity-0 shadow-xs transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <p className="px-4 py-3 text-xs font-medium text-[#0D2622]/82">
                {item.caption}
              </p>
            </button>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#F6FAF8] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="absolute top-3.5 right-3.5 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#0D6E6E] shadow-md transition-colors hover:bg-[#E5F6EE] focus-visible:outline-2 focus-visible:outline-[#0D6E6E]"
              >
                <X className="h-5 w-5" />
              </button>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + images.length) % images.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0D6E6E] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0D6E6E]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % images.length)
                    }
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0D6E6E] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0D6E6E]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <img
                src={selected.src}
                alt={selected.alt}
                decoding="async"
                className="max-h-[72vh] w-full bg-black/8 object-contain"
              />
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <p className="text-sm font-medium text-[#0D6E6E]">
                  {selected.caption}
                </p>
                {images.length > 1 && (
                  <span className="shrink-0 rounded-full bg-[#E5F6EE] px-3 py-1 font-display text-xs font-bold text-[#0D6E6E]">
                    {selectedIndex + 1} / {images.length}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
