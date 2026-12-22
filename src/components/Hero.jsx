import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { TornPaperEdge } from './Ornaments';

const SERENE_EASE = [0.22, 1, 0.36, 1];

export default function Hero({ isOpen = true }) {
  const heroPhoto = weddingData.gallery[0]?.src || weddingData.gallery[1]?.src;

  return (
    <section id="hero" className="relative overflow-hidden bg-[#302218] text-white">
      {/* Bagian Foto Couple + Overlay gelap atas/bawah ala dreamy-javanese */}
      <div className="relative min-h-[72dvh] w-full overflow-hidden">
        <img
          src={heroPhoto}
          alt={weddingData.meta.coupleShort}
          className="absolute inset-0 h-full w-full object-cover object-[50%_26%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#302218]"
        />

        {/* Strip aksen batik krem tipis di tepi atas */}
        <TornPaperEdge
          direction="bottom"
          colorClass="parchment-grain"
          className="absolute inset-x-0 top-0 h-5"
        />

        <div className="relative z-10 flex min-h-[72dvh] flex-col items-center justify-between px-6 pt-16 pb-10 text-center">
          <div>
            <motion.p
              initial={false}
              animate={
                isOpen ? { opacity: 1, y: 0 } : { opacity: 0.75, y: 6 }
              }
              transition={{ duration: 0.9, delay: isOpen ? 0.5 : 0, ease: SERENE_EASE }}
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/90"
            >
              The Wedding Of
            </motion.p>

            <motion.h2
              initial={false}
              animate={
                isOpen ? { opacity: 1, y: 0 } : { opacity: 0.85, y: 8 }
              }
              transition={{ duration: 1.0, delay: isOpen ? 0.62 : 0, ease: SERENE_EASE }}
              className="mt-2 font-display text-4xl font-semibold tracking-wide text-white sm:text-5xl"
            >
              {weddingData.couple.bride.shortName}
              <span className="mx-2 font-normal italic text-white/85">&amp;</span>
              {weddingData.couple.groom.shortName}
            </motion.h2>

            <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.24em] text-white/85">
              {weddingData.weddingDate.display}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1 text-white/80">
            <span className="text-[10px] uppercase tracking-[0.26em]">Scroll down</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-white" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Bagian Quote — teks putih bersih di atas #302218 */}
      <div className="relative bg-[#302218] px-6 pt-4 pb-12 text-center sm:px-8">
        <motion.blockquote
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SERENE_EASE }}
          className="mx-auto max-w-sm"
        >
          <p className="font-display text-lg italic leading-relaxed text-white/95">
            “{weddingData.opening.quote.translation}”
          </p>
          <footer className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
            — {weddingData.opening.quote.arabicRef} —
          </footer>
        </motion.blockquote>
      </div>

      <TornPaperEdge direction="top" colorClass="parchment-grain" />
    </section>
  );
}
