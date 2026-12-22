import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { BatikWatermark, GununganDivider, TornPaperEdge } from './Ornaments';

const SERENE_EASE = [0.22, 1, 0.36, 1];

export default function Gallery() {
  const photos = weddingData.gallery;
  const videoUrl = weddingData.galleryVideoUrl?.trim();
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length,
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#302218] text-white"
    >
      <TornPaperEdge direction="bottom" colorClass="parchment-grain" />
      <div className="relative px-5 py-14 sm:px-7 sm:py-16">
      <BatikWatermark variant="kawung" opacity={0.05} />

      <div className="relative z-10 mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SERENE_EASE }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/70">
            Precious Moments
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
            Galleries
          </h2>
          <GununganDivider className="py-3" />
        </motion.div>

        {/* Foto dibingkai kertas batik krem ala dreamy-javanese */}
        <div className="parchment-grain mt-4 rounded-xl p-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2.5">
            {photos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, transform: 'translateY(10px)' }}
                whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.9,
                  delay: (index % 2) * 0.08 + Math.floor(index / 2) * 0.05,
                  ease: SERENE_EASE,
                }}
                className="group relative aspect-[3/4] cursor-pointer overflow-hidden bg-[#302218] text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition || '50% 30%' }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </motion.button>
            ))}
          </div>
        </div>

        {videoUrl && (
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.95, ease: SERENE_EASE }}
            className="mt-8 overflow-hidden rounded-xl border border-white/20 bg-white/5 p-2"
          >
            <p className="px-2 pt-1 pb-2 text-center font-display text-lg text-white">
              Precious Moment Film
            </p>
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-[#302218]">
              <iframe
                src={videoUrl}
                title="Precious Moment Video"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: SERENE_EASE }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#302218]/95 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau foto galeri"
          >
            <motion.div
              initial={{ opacity: 0, transform: 'scale(0.96)' }}
              animate={{ opacity: 1, transform: 'scale(1)' }}
              exit={{ opacity: 0, transform: 'scale(0.97)' }}
              transition={{ duration: 0.4, ease: SERENE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-lg flex-col items-center"
            >
              <div className="mb-2 flex w-full items-center justify-end text-xs text-white/85">
                <div className="flex shrink-0 items-center gap-3">
                  <span className="tabular-nums text-white">
                    {selectedIndex + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Tutup galeri"
                    className="cursor-pointer rounded-full border border-white/40 bg-[#302218] p-2 text-white transition-colors hover:bg-white hover:text-[#302218]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative w-full overflow-hidden border border-white/25 bg-[#302218]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0, transform: 'scale(0.985)' }}
                    animate={{ opacity: 1, transform: 'scale(1)' }}
                    exit={{ opacity: 0, transform: 'scale(0.99)' }}
                    transition={{ duration: 0.35, ease: SERENE_EASE }}
                    className="max-h-[75dvh] w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full border border-white/40 bg-[#302218]/80 p-2 text-white transition-colors hover:bg-white hover:text-[#302218]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full border border-white/40 bg-[#302218]/80 p-2 text-white transition-colors hover:bg-white hover:text-[#302218]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
