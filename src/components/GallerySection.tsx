import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { IMAGES } from '../data/wedding';
import { WeddingImage } from './WeddingImage';

const GALLERY_ITEMS = [
  IMAGES.gardenLights,
  IMAGES.dinnerTable,
  IMAGES.heroCeremony,
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galeria" className="bg-[#FDFBF7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#C93B62]">Inspiración floral</p>
            <h2 className="font-display text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.15] font-normal text-[#1E261C]">
              Así imaginamos la noche
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#535F50]">
            Pulsa en cualquier foto para verla en grande. Flores frescas, mesas al sol
            y guirnaldas al caer la tarde en Madrid.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative overflow-hidden rounded-2xl bg-[#F3F6F1] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62] md:col-span-7"
          >
            <WeddingImage
              src={GALLERY_ITEMS[0].src}
              alt={GALLERY_ITEMS[0].alt}
              title={GALLERY_ITEMS[0].title}
              className="aspect-[16/10] h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 pt-16">
              <p className="font-display text-lg text-white">
                {GALLERY_ITEMS[0].title}
              </p>
              <p className="mt-1 text-xs text-white/90">
                {GALLERY_ITEMS[0].caption}
              </p>
            </div>
          </button>

          <div className="flex flex-col gap-5 md:col-span-5">
            {GALLERY_ITEMS.slice(1).map((item, offset) => {
              const index = offset + 1;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative flex-1 overflow-hidden rounded-2xl bg-[#F3F6F1] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
                >
                  <WeddingImage
                    src={item.src}
                    alt={item.alt}
                    title={item.title}
                    className="aspect-[4/3] h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 pt-14">
                    <p className="font-display text-base text-white">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Cerrar galería"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
            aria-label="Foto anterior"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white md:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl bg-[#1E261C]"
            onClick={(event) => event.stopPropagation()}
          >
            <WeddingImage
              src={activeItem.src}
              alt={activeItem.alt}
              title={activeItem.title}
              className="max-h-[72vh] w-full object-contain"
            />
            <div className="flex flex-col gap-1 px-6 py-4 text-white sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-display text-lg">{activeItem.title}</p>
              <p className="text-xs text-white/80">{activeItem.caption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Siguiente foto"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white md:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
