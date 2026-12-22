import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { weddingData } from '../data/weddingData';
import { BatikWatermark, GununganDivider, TornPaperEdge } from './Ornaments';

const SERENE_EASE = [0.22, 1, 0.36, 1];

export default function LoveStory() {
  const stories = weddingData.loveStory;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stories[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % stories.length);
  };

  return (
    <section id="story" className="relative overflow-hidden bg-sogan text-ivory">
      <TornPaperEdge direction="top" colorClass="bg-sogan" className="-mt-6" />

      <div className="relative px-6 py-14 sm:px-8 sm:py-16">
        <BatikWatermark variant="kawung" opacity={0.06} />

        <div className="relative z-10 mx-auto max-w-md text-center">
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.95, ease: SERENE_EASE }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Our Love Story
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-ivory sm:text-4xl">
              Laku Tresna
            </h2>
            <GununganDivider className="py-3" />
          </motion.div>

          {/* Carousel tahap cerita ala dreamy-javanese */}
          <div className="mt-4 flex items-center justify-between gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Cerita sebelumnya"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-sogan"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="min-h-[240px] flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.article
                  key={current.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.4, ease: SERENE_EASE }}
                  className="flex flex-col items-center px-2"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-gold/65 bg-charcoal">
                    <span className="font-display text-2xl font-semibold text-gold">
                      {current.year}
                    </span>
                  </div>

                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    {current.phase} &bull; {current.location}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-ivory">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-ivory/80 sm:text-sm">
                    {current.description}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Cerita berikutnya"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-sogan"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {stories.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Pilih cerita ${item.phase}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'w-6 bg-gold' : 'w-1.5 bg-ivory/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
