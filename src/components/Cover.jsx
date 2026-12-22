import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { getGuestNameFromUrl, weddingData } from '../data/weddingData';
import { BatikWatermark, GununganDivider } from './Ornaments';

const SERENE_EASE = [0.22, 1, 0.36, 1];

// Partikel emas lembut (GPU-only translate3d + opacity) untuk atmosfer sakral
const GOLD_MOTES = [
  { id: 'm1', left: '8%', size: 3, duration: '14s', delay: '-2s', opacity: 0.45, drift: '14px' },
  { id: 'm2', left: '16%', size: 2, duration: '18s', delay: '-9s', opacity: 0.35, drift: '-10px' },
  { id: 'm3', left: '25%', size: 3.5, duration: '16s', delay: '-5s', opacity: 0.4, drift: '18px' },
  { id: 'm4', left: '34%', size: 2, duration: '20s', delay: '-13s', opacity: 0.3, drift: '-14px' },
  { id: 'm5', left: '44%', size: 2.5, duration: '15s', delay: '-4s', opacity: 0.45, drift: '10px' },
  { id: 'm6', left: '54%', size: 3, duration: '19s', delay: '-11s', opacity: 0.38, drift: '-16px' },
  { id: 'm7', left: '63%', size: 2, duration: '17s', delay: '-7s', opacity: 0.35, drift: '12px' },
  { id: 'm8', left: '72%', size: 3.5, duration: '15s', delay: '-1s', opacity: 0.42, drift: '-12px' },
  { id: 'm9', left: '81%', size: 2.5, duration: '21s', delay: '-15s', opacity: 0.32, drift: '16px' },
  { id: 'm10', left: '90%', size: 3, duration: '16s', delay: '-6s', opacity: 0.4, drift: '-14px' },
];

export default function Cover({ onOpen }) {
  const guestName = useMemo(() => getGuestNameFromUrl(), []);
  const coverVideoUrl = weddingData.opening.coverVideoUrl?.trim();
  const coverPhotoUrl = weddingData.opening.coverPhotoUrl?.trim();

  return (
    <motion.div
      key="wedding-cover"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 1,
        transition: { duration: 1.45, ease: SERENE_EASE },
      }}
      className="fixed inset-0 z-50 flex min-h-dvh overflow-hidden text-ivory"
    >
      {/* Panel Kiri — Daun kertas kiri bergeser ke kiri saat dibuka */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        exit={{
          x: '-100%',
          transition: { duration: 1.28, delay: 0.14, ease: SERENE_EASE },
        }}
        className="relative h-full w-1/2 overflow-hidden bg-[#302218] shadow-[12px_0_32px_rgba(0,0,0,0.45)]"
      >
        {coverVideoUrl ? (
          <>
            <video
              src={coverVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="pointer-events-none absolute inset-0 h-full w-[200%] max-w-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#302218]/68" />
          </>
        ) : coverPhotoUrl ? (
          <>
            <img
              src={coverPhotoUrl}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-[200%] max-w-none object-cover object-[50%_26%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#302218]/80 via-[#302218]/45 to-[#302218]/88" />
          </>
        ) : null}
        <BatikWatermark variant="kawung" opacity={0.07} />
        <span className="pointer-events-none absolute inset-y-4 left-4 right-0 border-y border-l border-white/25 sm:inset-y-6 sm:left-6" />
        {/* Garis lipatan tengah */}
        <span className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/45 to-transparent" />
      </motion.div>

      {/* Panel Kanan — Daun kertas kanan bergeser ke kanan saat dibuka */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        exit={{
          x: '100%',
          transition: { duration: 1.28, delay: 0.14, ease: SERENE_EASE },
        }}
        className="relative h-full w-1/2 overflow-hidden bg-[#302218] shadow-[-12px_0_32px_rgba(0,0,0,0.45)]"
      >
        {coverVideoUrl ? (
          <>
            <video
              src={coverVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="pointer-events-none absolute inset-0 -left-full h-full w-[200%] max-w-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#302218]/68" />
          </>
        ) : coverPhotoUrl ? (
          <>
            <img
              src={coverPhotoUrl}
              alt=""
              className="pointer-events-none absolute inset-0 -left-full h-full w-[200%] max-w-none object-cover object-[50%_26%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#302218]/80 via-[#302218]/45 to-[#302218]/88" />
          </>
        ) : null}
        <BatikWatermark variant="kawung" opacity={0.07} />
        <span className="pointer-events-none absolute inset-y-4 right-4 left-0 border-y border-r border-white/25 sm:inset-y-6 sm:right-6" />
        {/* Garis lipatan tengah */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/45 to-transparent" />
      </motion.div>

      {/* Partikel emas melayang — memudar halus sebelum panel terbelah */}
      <motion.div
        aria-hidden="true"
        exit={{ opacity: 0, transition: { duration: 0.28, ease: SERENE_EASE } }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {GOLD_MOTES.map((mote) => (
          <span
            key={mote.id}
            className="cover-gold-mote absolute top-0 rounded-full bg-gold"
            style={{
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDuration: mote.duration,
              animationDelay: mote.delay,
              '--mote-opacity': mote.opacity,
              '--mote-drift': mote.drift,
            }}
          />
        ))}
      </motion.div>

      {/* Lapisan Konten Tengah & Tombol Segel Bulat — fade-out cepat agar tidak terpotong */}
      <motion.div
        initial={{ opacity: 1 }}
        exit={{
          opacity: 0,
          scale: 1.03,
          transition: { duration: 0.28, ease: SERENE_EASE },
        }}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between px-6 py-12 text-center sm:py-16"
      >
        {/* Bagian Atas: Salam & Nama Pengantin */}
        <div className="flex max-w-md flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SERENE_EASE }}
            className="font-javanese text-lg tracking-wider text-gold/90"
          >
            {weddingData.meta.aksaraGreeting}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: SERENE_EASE }}
            className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-gold"
          >
            The Wedding Of
          </motion.p>

          <GununganDivider breathing className="my-1 py-2.5" />

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2, ease: SERENE_EASE }}
            className="font-display text-4xl font-semibold tracking-wide text-ivory sm:text-5xl"
          >
            {weddingData.couple.bride.shortName}{' '}
            <span className="font-normal italic text-gold">&amp;</span>{' '}
            {weddingData.couple.groom.shortName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.32, ease: SERENE_EASE }}
            className="mt-2.5 text-xs uppercase tracking-[0.2em] text-ivory/75"
          >
            {weddingData.weddingDate.display}
          </motion.p>
        </div>

        {/* Bagian Tengah: Tombol Segel Bulat (Wax Seal / Medallion) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.4, ease: SERENE_EASE }}
          className="pointer-events-auto my-6 flex flex-col items-center"
        >
          <button
            type="button"
            onClick={onOpen}
            aria-label="Buka Undangan"
            className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border-2 border-[#EFE2CC] bg-[#EFE2CC] text-[#302218] shadow-[0_0_0_6px_rgba(239,226,204,0.18),0_18px_40px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:h-32 sm:w-32"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-[#302218]/45 transition-transform duration-700 group-hover:rotate-12"
            />
            <span className="relative z-10 flex flex-col items-center">
              <span className="font-display text-xl font-semibold tracking-wider text-[#302218] sm:text-2xl">
                {weddingData.meta.monogram}
              </span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#302218]/80">
                Buka
              </span>
            </span>
          </button>

          <span className="mt-4 text-[10px] font-medium uppercase tracking-[0.26em] text-white/80">
            Ketuk Segel untuk Membuka
          </span>
        </motion.div>

        {/* Bagian Bawah: Nama Tamu Undangan */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.5, ease: SERENE_EASE }}
          className="w-full max-w-xs border-y border-white/25 bg-[#302218]/80 px-4 py-4 backdrop-blur-[2px]"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/70">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-1.5 font-display text-2xl font-semibold text-white [overflow-wrap:anywhere]">
            {guestName || 'Tamu Undangan'}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
