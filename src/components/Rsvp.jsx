import { motion } from 'framer-motion';
import { CheckCircle2, Mail, QrCode, Users } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useState } from 'react';
import { getGuestNameFromUrl, weddingData } from '../data/weddingData';
import { getWishes, submitRsvp } from '../services/rsvpService';

const SERENE_EASE = [0.22, 1, 0.36, 1];

function formatDateLabel(iso) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

function getInitials(name) {
  return String(name || 'T')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function Rsvp() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState(() => getGuestNameFromUrl());
  const [attendance, setAttendance] = useState('Hadir');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [ticket, setTicket] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const heroRsvpPhoto = weddingData.gallery[2]?.src || weddingData.gallery[0]?.src;

  useEffect(() => {
    let active = true;
    getWishes().then((list) => {
      if (active) setWishes(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const created = await submitRsvp({
        name,
        attendance,
        guests,
        message,
      });
      setWishes((prev) => [created, ...prev]);
      if (created.attendance === 'Hadir' && created.checkInCode) {
        setTicket(created);
      } else {
        setTicket(null);
      }
      setMessage('');
      setShowForm(false);
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal mengirim konfirmasi RSVP.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="relative overflow-hidden bg-[#302218] text-white">
      {/* Foto Couple full-bleed di atas blok RSVP ala mobile dreamy-javanese */}
      <div className="relative h-56 w-full overflow-hidden sm:h-64">
        <img
          src={heroRsvpPhoto}
          alt={weddingData.meta.coupleShort}
          loading="lazy"
          className="h-full w-full object-cover object-[50%_58%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#302218]/20 via-transparent to-[#302218]"
        />
      </div>

      {/* Blok RSVP */}
      <div className="relative z-10 mx-auto -mt-10 max-w-md bg-[#302218] px-5 pt-6 pb-12 text-center sm:px-7">
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, ease: SERENE_EASE }}
        >
          <h2 className="font-display text-5xl font-semibold tracking-wider text-white sm:text-6xl">
            RSVP
          </h2>
          <p className="mt-2 text-xs text-white/75">
            <strong className="font-semibold text-white">{wishes.length} guest</strong>{' '}
            response will join, let&apos;s send your response too.
          </p>

          {/* Tombol kotak persegi putih ala referensi 1:1 */}
          <button
            type="button"
            onClick={() => {
              setShowForm(true);
              document.getElementById('rsvp-name')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              window.setTimeout(() => document.getElementById('rsvp-name')?.focus(), 400);
            }}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#302218] transition-opacity hover:opacity-90"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reservation (RSVP)</span>
          </button>
        </motion.div>

        {ticket && (
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.85, ease: SERENE_EASE }}
            className="parchment-grain mt-7 border border-white/30 p-6 text-center text-[#302218] shadow-lg"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#5B4331]">
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>E-Pass Check-in Tamu</span>
            </div>

            <p className="mt-2 font-display text-2xl font-semibold text-[#302218] [overflow-wrap:anywhere]">
              {ticket.name}
            </p>
            <p className="mt-1 text-xs text-[#3D2B1F]">
              {weddingData.couple.bride.shortName} &amp;{' '}
              {weddingData.couple.groom.shortName} &bull; {ticket.guests} Tamu
            </p>

            <div className="mx-auto mt-4 inline-block bg-white p-2.5 shadow-sm">
              <QRCodeSVG
                value={JSON.stringify({
                  code: ticket.checkInCode,
                  guest: ticket.name,
                  guests: ticket.guests,
                  event: weddingData.meta.hashtag,
                })}
                size={144}
                bgColor="#FFFFFF"
                fgColor="#302218"
                level="M"
              />
            </div>

            <p className="mt-3 font-mono text-sm font-semibold tracking-[0.2em] text-[#302218]">
              {ticket.checkInCode}
            </p>
            <p className="mt-1 text-[11px] text-[#5B4331]">
              Tunjukkan QR Code ini di meja penerima tamu {weddingData.venue.city}.
            </p>
          </motion.div>
        )}

        {/* Section Wishes + Form Send a Wish */}
        <div id="wishes" className="mt-12 scroll-mt-6 text-left">
          <div className="flex items-center justify-between border-b border-white/20 pb-2.5">
            <h3 className="font-display text-2xl font-semibold text-white">
              Wishes
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{wishes.length} Ucapan</span>
            </span>
          </div>

          <div className="mt-5 max-h-[400px] space-y-4 overflow-y-auto pr-1 pb-2">
            {wishes.length === 0 ? (
              <p className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center text-xs text-white/70">
                Belum ada ucapan. Jadilah yang pertama mengirim doa restu untuk{' '}
                {weddingData.meta.coupleShort}.
              </p>
            ) : (
              wishes.map((wish) => (
              <article key={wish.id} className="flex items-start gap-2.5">
                {/* Avatar inisial bulat di sebelah kiri ala mobile dreamy-javanese */}
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#302218]"
                >
                  {getInitials(wish.name)}
                </div>

                <div className="min-w-0 flex-1 rounded-2xl bg-white p-3.5 text-left text-[#302218] shadow-[0_6px_18px_rgba(0,0,0,0.2)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#302218] [overflow-wrap:anywhere]">
                      {wish.name}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        wish.attendance === 'Hadir'
                          ? 'bg-[#302218] text-white'
                          : 'border border-[#302218]/25 text-[#5B4331]'
                      }`}
                    >
                      {wish.attendance === 'Hadir' && (
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>
                        {wish.attendance}
                        {wish.attendance === 'Hadir' && wish.guests > 0
                          ? ` (${wish.guests})`
                          : ''}
                      </span>
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#3D2B1F] [overflow-wrap:anywhere]">
                    {wish.message}
                  </p>

                  <div className="mt-2 flex items-center justify-between text-[10px] text-[#5B4331]">
                    <span>{formatDateLabel(wish.createdAt)}</span>
                    {wish.checkInCode && (
                      <span className="font-mono tracking-wider">
                        #{wish.checkInCode}
                      </span>
                    )}
                  </div>
                </div>
              </article>
              ))
            )}
          </div>

          {/* Form Send a Wish dengan tombol full-width pill putih */}
          <form
            onSubmit={handleSubmit}
            className={`mt-7 space-y-3.5 border-t border-white/15 pt-6 ${
              showForm ? 'block' : 'block'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
              Send a wish:
            </p>

            <input
              id="rsvp-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama lengkap Anda"
              maxLength={80}
              required
              className="w-full rounded-lg border border-white/25 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                {['Hadir', 'Tidak Hadir'].map((option) => {
                  const selected = attendance === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setAttendance(option)}
                      className={`cursor-pointer border px-2 py-2 text-[11px] font-medium transition-colors ${
                        selected
                          ? 'border-white bg-white text-[#302218]'
                          : 'border-white/25 bg-transparent text-white/80 hover:border-white/60'
                      }`}
                    >
                      {option === 'Hadir' ? 'Hadir' : 'Absen'}
                    </button>
                  );
                })}
              </div>

              <select
                id="rsvp-guests"
                aria-label="Jumlah tamu"
                value={guests}
                disabled={attendance !== 'Hadir'}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full rounded-lg border border-white/25 bg-[#302218] px-3 py-2 text-xs text-white focus:border-white focus:outline-none disabled:opacity-45"
              >
                {[1, 2, 3, 4].map((num) => (
                  <option key={num} value={num}>
                    {num} Orang
                  </option>
                ))}
              </select>
            </div>

            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="ex: congrats for this event"
              maxLength={400}
              required
              className="w-full resize-none rounded-lg border border-white/25 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
            />

            {errorMsg && (
              <p className="text-xs text-red-300" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-full border border-white bg-white px-5 py-3 text-xs font-semibold text-[#302218] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'sending...' : 'submit now'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
