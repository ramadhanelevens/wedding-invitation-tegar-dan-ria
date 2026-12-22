import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Shirt } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  buildGoogleCalendarUrl,
  getSessionFromUrl,
  weddingData,
} from '../data/weddingData';
import { BatikWatermark, GununganDivider } from './Ornaments';

const SERENE_EASE = [0.22, 1, 0.36, 1];

function computeTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Events() {
  const { events, venue, dressCode, weddingDate } = weddingData;
  const activeSession = useMemo(() => getSessionFromUrl(), []);
  const [countdown, setCountdown] = useState(() =>
    computeTimeRemaining(weddingDate.iso),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeTimeRemaining(weddingDate.iso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [weddingDate.iso]);

  const visibleEvents = useMemo(() => {
    if (activeSession === 'all') return events;
    const matched = events.filter((event) => event.id === activeSession);
    return matched.length > 0 ? matched : events;
  }, [events, activeSession]);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-sogan px-5 py-14 text-ivory sm:px-7 sm:py-16"
    >
      <BatikWatermark variant="kawung" opacity={0.05} />

      <div className="relative z-10 mx-auto max-w-md">
        {/* Kartu Parchment Save the Date + Countdown ala dreamy-javanese */}
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(12px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SERENE_EASE }}
          className="parchment-grain rounded-2xl border border-gold/40 px-5 py-8 text-center text-sogan shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:px-7"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
            Save The Date
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-sogan sm:text-4xl">
            {weddingDate.display}
          </h2>
          <p className="mt-1 text-xs italic text-bronze">
            {weddingDate.javaneseCalendar}
          </p>

          <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl border border-sogan/15 bg-white/55 px-1.5 py-3"
              >
                <span className="block font-display text-2xl font-semibold tabular-nums text-sogan sm:text-3xl">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-bronze">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs font-medium text-sogan/90">{venue.name}</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-charcoal/80">
            {venue.address}
          </p>

          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-sogan px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-sogan transition-colors hover:bg-sogan hover:text-ivory"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>See Location</span>
          </a>
        </motion.div>

        {/* Wedding Detail: Akad Nikah & Resepsi */}
        <div id="wedding-detail" className="mt-14 scroll-mt-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/70">
            Rangkaian Acara
          </p>
          <h3 className="mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
            Wedding Detail
          </h3>
          {activeSession !== 'all' && visibleEvents.length === 1 && (
            <p className="mt-2 inline-block rounded-full border border-white/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
              Sesi Khusus: {visibleEvents[0].title}
            </p>
          )}
          <GununganDivider className="py-3" />

          <div className="mt-3 space-y-6">
            {visibleEvents.map((event, index) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, transform: 'translateY(12px)' }}
                whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.1,
                  ease: SERENE_EASE,
                }}
                className="rounded-2xl border border-white/25 bg-white/5 px-5 py-6 text-center"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/70">
                  {event.javaneseSubtitle}
                </p>
                <h4 className="mt-1 font-display text-2xl font-semibold text-white">
                  {event.title}
                </h4>

                <div className="mt-3 space-y-1.5 text-xs text-white/85 sm:text-sm">
                  <p className="font-medium text-white">{event.date}</p>
                  <p className="flex items-center justify-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                    <span>{event.time}</span>
                  </p>
                  <p className="pt-1 font-medium text-white">{event.venue}</p>
                  <p className="text-xs text-white/70">{event.address}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#302218]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>See Location</span>
                  </a>
                  <a
                    href={buildGoogleCalendarUrl(event.calendar)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#302218] transition-opacity hover:opacity-90"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Simpan Kalender</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Busana Tamu / Dress Code */}
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(12px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, ease: SERENE_EASE }}
          className="mt-8 rounded-2xl border border-gold/25 bg-charcoal/80 p-5 text-center"
        >
          <div className="inline-flex items-center gap-2 text-gold">
            <Shirt className="h-4 w-4" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">
              {dressCode.title}
            </p>
          </div>
          <h4 className="mt-1.5 font-display text-2xl font-semibold text-ivory">
            {dressCode.theme}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-ivory/80">
            {dressCode.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {dressCode.swatches.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-4 w-4 rounded-full border border-gold/50"
                  style={{ backgroundColor: swatch.hex }}
                  title={swatch.name}
                />
                <span className="text-[11px] text-ivory/75">{swatch.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
