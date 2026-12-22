import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Lock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import AudioPlayer from './components/AudioPlayer';
import Couple from './components/Couple';
import Cover from './components/Cover';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import LinkGenerator from './components/LinkGenerator';
import QuickNav from './components/QuickNav';
import Rsvp from './components/Rsvp';
import { isGeneratorMode, weddingData } from './data/weddingData';

export default function App() {
  const [generatorMode, setGeneratorMode] = useState(() => isGeneratorMode());
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const onPopState = () => {
      setGeneratorMode(isGeneratorMode());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.body.style.overflow = generatorMode || isOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [generatorMode, isOpen]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    audioRef.current?.start();
  };

  const handlePreviewInvitation = () => {
    window.history.pushState({}, '', window.location.pathname || '/');
    setIsOpen(false);
    setGeneratorMode(false);
  };

  const handleOpenPortal = () => {
    const basePath = window.location.pathname || '/';
    window.history.pushState({}, '', `${basePath}?mode=generator`);
    setGeneratorMode(true);
  };

  if (generatorMode) {
    return (
      <MotionConfig reducedMotion="user">
        <LinkGenerator onPreview={handlePreviewInvitation} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#302218] text-white">
        <AnimatePresence>
          {!isOpen && <Cover onOpen={handleOpenInvitation} />}
        </AnimatePresence>

        <main className="mx-auto min-h-dvh w-full max-w-lg border-x border-white/10 bg-[#302218] shadow-[0_0_60px_rgba(0,0,0,0.5)]">
          <Hero isOpen={isOpen} />
          <Couple />
          <Gallery />
          <Events />
          <Rsvp />

          <footer className="border-t border-white/15 bg-[#302218] px-4 pt-12 pb-28 text-center text-white sm:px-6">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Thank You
            </h2>
            <p className="mt-2 font-display text-xl text-white/90">
              {weddingData.couple.bride.shortName}{' '}
              <span className="italic text-white/75">&amp;</span>{' '}
              {weddingData.couple.groom.shortName}
            </p>
            <p className="mt-1.5 font-javanese text-base text-white/80">
              {weddingData.meta.aksaraCouple}
            </p>
            <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-white/75">
              Matur nuwun sanget awit rawuh lan donga pangestu panjenengan.
            </p>

            <div className="mt-6 overflow-hidden">
              <img
                src="/images/javanese-footer-collage.jpg"
                alt="Kolase Wayang Gunungan, Wayang Kulit, mawar peach, dan dedaunan"
                loading="lazy"
                className="mx-auto w-full object-contain"
              />
            </div>

            <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-white/65">
              {weddingData.weddingDate.display} &bull; {weddingData.meta.hashtag}
            </p>
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={handleOpenPortal}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] tracking-[0.18em] text-white/40 transition-colors duration-200 hover:text-white/80"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{weddingData.adminAccess.portalLabel}</span>
              </button>
            </div>
          </footer>
        </main>

        <QuickNav isOpen={isOpen} />
        <AudioPlayer ref={audioRef} isOpen={isOpen} />
      </div>
    </MotionConfig>
  );
}
