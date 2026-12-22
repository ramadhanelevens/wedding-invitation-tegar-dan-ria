import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { BatikWatermark, GununganDivider } from './Ornaments';

function InstagramIcon({ className = 'h-3 w-3' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const SERENE_EASE = [0.22, 1, 0.36, 1];

function CoupleCard({ person, align = 'left', delay = 0 }) {
  const isLeft = align === 'left';
  const cleanHandle = String(person.instagram || '').replace(/^@/, '');
  const igUrl = cleanHandle ? `https://instagram.com/${cleanHandle}` : '';

  return (
    <motion.article
      initial={{ opacity: 0, transform: 'translateY(12px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, delay, ease: SERENE_EASE }}
      className={`relative rounded-[18px] bg-sogan p-5 text-ivory shadow-[0_14px_34px_rgba(48,34,24,0.28)] sm:p-6 ${
        isLeft ? 'mr-2 sm:mr-6' : 'ml-2 sm:ml-6'
      }`}
    >
      <div
        className={`flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left ${
          isLeft ? '' : 'sm:flex-row-reverse sm:text-right'
        }`}
      >
        <div className="h-44 w-32 shrink-0 overflow-hidden rounded-xl border border-gold/45 bg-[#302218] p-1 sm:h-48 sm:w-36">
          <img
            src={person.photo}
            alt={person.fullName}
            loading="lazy"
            className="h-full w-full rounded-lg object-cover object-[50%_24%]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            {person.role}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-ivory">
            {person.fullName}
          </h3>
          <p className="mt-2 text-xs text-ivory/70">{person.birthOrder}</p>
          <p className="mt-0.5 text-xs font-medium leading-relaxed text-ivory/90 sm:text-sm">
            {person.parents}
          </p>
          <p className="mt-1.5 text-[11px] text-gold/80">{person.origin}</p>

          {igUrl && (
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ivory/35 px-3 py-1 text-[11px] font-medium text-ivory/90 transition-colors hover:border-gold hover:bg-gold hover:text-sogan"
            >
              <InstagramIcon className="h-3 w-3" />
              <span>@{cleanHandle}</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Couple() {
  const { opening, couple } = weddingData;

  return (
    <section
      id="couple"
      className="parchment-grain relative overflow-hidden px-5 py-14 text-sogan sm:px-7 sm:py-16"
    >
      <BatikWatermark variant="kawung" opacity={0.07} />

      <div className="relative z-10 mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SERENE_EASE }}
          className="text-center"
        >
          <p className="font-display text-xl italic text-bronze">
            {opening.salam}
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-charcoal/85 sm:text-sm">
            {opening.intro}
          </p>
        </motion.div>

        <div className="mt-9 space-y-5">
          <CoupleCard person={couple.bride} align="left" />
          <GununganDivider dark className="py-1" />
          <CoupleCard person={couple.groom} align="right" delay={0.12} />
        </div>
      </div>
    </section>
  );
}
