import {
  CalendarClock,
  Check,
  Copy,
  Eye,
  KeyRound,
  Link2,
  Lock,
  LogOut,
  MessageSquareText,
  Phone,
  RotateCcw,
  Send,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  formatWaBroadcastMessage,
  parseGuestLine,
  weddingData,
} from '../data/weddingData';
import { BatikWatermark, GununganDivider } from './Ornaments';

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

function readPortalAuth(sessionKey) {
  try {
    return window.sessionStorage.getItem(sessionKey) === 'authenticated';
  } catch {
    return false;
  }
}

export default function LinkGenerator({ onPreview }) {
  const { adminAccess, linkGenerator } = weddingData;
  const { templates, placeholderGuests, sessions } = linkGenerator;

  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    readPortalAuth(adminAccess.sessionKey),
  );
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [rawNames, setRawNames] = useState('');
  const [selectedSession, setSelectedSession] = useState(
    sessions[0]?.id || 'all',
  );
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    templates[0]?.id || 'formal',
  );
  const [templateBody, setTemplateBody] = useState(templates[0]?.body || '');
  const [copiedKey, setCopiedKey] = useState(null);

  const selectedTemplate = useMemo(
    () => templates.find((t) => t.id === selectedTemplateId) || templates[0],
    [templates, selectedTemplateId],
  );

  const selectedSessionObj = useMemo(
    () => sessions.find((s) => s.id === selectedSession) || sessions[0],
    [sessions, selectedSession],
  );

  const baseUrl = useMemo(() => {
    if (typeof window === 'undefined') return '/';
    return `${window.location.origin}${window.location.pathname || '/'}`;
  }, []);

  const guestEntries = useMemo(() => {
    const sessionParam =
      selectedSession && selectedSession !== 'all'
        ? `&sesi=${encodeURIComponent(selectedSession)}`
        : '';

    return rawNames
      .split(/\r?\n/)
      .map(parseGuestLine)
      .filter(Boolean)
      .map((parsed, index) => {
        const link = `${baseUrl}?to=${encodeURIComponent(parsed.name)}${sessionParam}`;
        const waText = formatWaBroadcastMessage(
          templateBody,
          parsed.name,
          link,
        );
        const waHref = parsed.phone
          ? `https://wa.me/${parsed.phone}?text=${encodeURIComponent(waText)}`
          : `https://wa.me/?text=${encodeURIComponent(waText)}`;
        return {
          key: `${index}-${parsed.name}-${parsed.phone}-${selectedSession}`,
          name: parsed.name,
          phone: parsed.phone,
          link,
          waText,
          waHref,
        };
      });
  }, [rawNames, templateBody, baseUrl, selectedSession]);

  const liveRenderedPreview = useMemo(() => {
    if (guestEntries.length > 0) {
      return guestEntries[0].waText;
    }
    const sampleName = 'Bapak Budi & Sekeluarga';
    const sessionParam =
      selectedSession && selectedSession !== 'all'
        ? `&sesi=${encodeURIComponent(selectedSession)}`
        : '';
    const sampleLink = `${baseUrl}?to=${encodeURIComponent(sampleName)}${sessionParam}`;
    return formatWaBroadcastMessage(templateBody, sampleName, sampleLink);
  }, [guestEntries, templateBody, baseUrl, selectedSession]);

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (pinInput.trim() === adminAccess.pin) {
      try {
        window.sessionStorage.setItem(adminAccess.sessionKey, 'authenticated');
      } catch {
        // Ignore storage restrictions
      }
      setIsAuthenticated(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('PIN tidak sesuai. Silakan periksa kembali.');
    }
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem(adminAccess.sessionKey);
    } catch {
      // Ignore storage restrictions
    }
    setIsAuthenticated(false);
    setPinInput('');
    setPinError('');
  };

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplateId(tpl.id);
    setTemplateBody(tpl.body);
  };

  const handleResetTemplate = () => {
    setTemplateBody(selectedTemplate?.body || '');
  };

  const isTemplateModified = templateBody !== (selectedTemplate?.body || '');

  const handleCopy = async (key, text) => {
    await copyToClipboard(text);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const handleCopyAllLinks = () => {
    if (guestEntries.length === 0) return;
    const formatted = guestEntries
      .map((entry, idx) => `${idx + 1}. ${entry.name}\n${entry.link}`)
      .join('\n\n');
    handleCopy('all-links', formatted);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-sogan px-5 py-10 text-ivory">
        <main className="relative w-full max-w-md overflow-hidden border border-gold/30 bg-charcoal/90 px-6 py-9 text-center shadow-[0_0_50px_rgba(0,0,0,0.65)] sm:px-8">
          <BatikWatermark variant="kawung" opacity={0.06} />
          <span className="pointer-events-none absolute inset-2 border border-gold/15" />

          <div className="relative z-10">
            <div className="mx-auto flex h-11 w-11 items-center justify-center border border-gold/40 bg-sogan text-gold">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              {adminAccess.portalLabel}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-semibold text-ivory">
              {weddingData.couple.bride.shortName}{' '}
              <span className="font-normal italic text-gold">&amp;</span>{' '}
              {weddingData.couple.groom.shortName}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-ivory/75">
              Masukkan PIN untuk mengakses Guest Link &amp; WhatsApp Generator.
            </p>

            <GununganDivider className="py-3" />

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div>
                <label
                  htmlFor="portal-pin-input"
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold"
                >
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PIN Akses</span>
                </label>
                <input
                  id="portal-pin-input"
                  type="password"
                  inputMode="numeric"
                  autoComplete="current-password"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    if (pinError) setPinError('');
                  }}
                  placeholder="Masukkan 6 digit PIN"
                  required
                  className="mt-2 w-full border border-gold/35 bg-sogan px-3.5 py-2.5 text-center font-mono text-base tracking-[0.35em] text-ivory placeholder:text-xs placeholder:tracking-normal placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                />
              </div>

              {pinError && (
                <p
                  className="text-center text-xs text-red-300"
                  role="alert"
                >
                  {pinError}
                </p>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="w-full cursor-pointer border border-gold bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-sogan transition-colors duration-200 hover:bg-ivory"
                >
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={onPreview}
                  className="w-full cursor-pointer border border-gold/40 bg-sogan px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-colors duration-200 hover:border-gold hover:bg-gold/10"
                >
                  Kembali ke Undangan
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-sogan text-ivory">
      <main className="relative mx-auto min-h-dvh w-full max-w-lg overflow-hidden border-x border-gold/15 bg-sogan px-5 py-10 shadow-[0_0_50px_rgba(0,0,0,0.65)] sm:px-8">
        <BatikWatermark variant="kawung" opacity={0.06} />

        <div className="relative z-10">
          <header className="text-center">
            <p className="font-javanese text-base text-gold">
              {weddingData.meta.aksaraCouple}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              {adminAccess.portalLabel} &bull; Undangan Digital
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-ivory sm:text-4xl">
              Guest Link &amp; WA Generator
            </h1>
            <p className="mt-2 text-xs text-ivory/75">
              {weddingData.couple.bride.shortName} &amp;{' '}
              {weddingData.couple.groom.shortName} &bull;{' '}
              {weddingData.weddingDate.display}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={onPreview}
                className="inline-flex cursor-pointer items-center gap-2 border border-gold/60 bg-charcoal px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold transition-colors duration-200 hover:bg-gold hover:text-sogan"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview Undangan</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-2 border border-gold/30 bg-sogan px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/80 transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            </div>

            <GununganDivider className="py-3" />
          </header>

          <section className="space-y-5 border border-gold/30 bg-charcoal/80 p-5">
            <div>
              <label
                htmlFor="guest-names-input"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold"
              >
                Daftar Tamu (1 baris: Nama Tamu | Nomor WA)
              </label>
              <p className="mt-1 text-[11px] text-ivory/60">
                Nomor WA opsional (pemisah <code>|</code> atau <code>,</code>).
                Kosongkan nomor untuk kirim ke grup.
              </p>
              <textarea
                id="guest-names-input"
                rows={5}
                value={rawNames}
                onChange={(e) => setRawNames(e.target.value)}
                placeholder={placeholderGuests}
                className="mt-2 w-full resize-y border border-gold/30 bg-sogan px-3.5 py-2.5 text-sm leading-relaxed text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="guest-session-select"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold"
              >
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sesi Acara untuk Tamu</span>
              </label>
              <select
                id="guest-session-select"
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="mt-2 w-full border border-gold/30 bg-sogan px-3.5 py-2.5 text-xs font-medium text-ivory focus:border-gold focus:outline-none"
              >
                {sessions.map((session) => (
                  <option key={session.id} value={session.id}>
                    {session.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                Template Pesan WhatsApp
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {templates.map((tpl) => {
                  const active = tpl.id === selectedTemplate?.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl)}
                      className={`cursor-pointer border px-3 py-2 text-xs font-medium transition-colors duration-200 ${
                        active
                          ? 'border-gold bg-gold text-sogan'
                          : 'border-gold/30 bg-sogan text-ivory/80 hover:border-gold/60'
                      }`}
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="wa-template-editor"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold"
                >
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Isi Pesan ({selectedTemplate?.label})</span>
                </label>

                <button
                  type="button"
                  onClick={handleResetTemplate}
                  disabled={!isTemplateModified}
                  className="inline-flex cursor-pointer items-center gap-1 border border-gold/40 bg-sogan px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-sogan disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Template</span>
                </button>
              </div>

              <textarea
                id="wa-template-editor"
                rows={7}
                value={templateBody}
                onChange={(e) => setTemplateBody(e.target.value)}
                className="mt-2 w-full resize-y border border-gold/30 bg-sogan px-3.5 py-2.5 text-xs leading-relaxed text-ivory/90 focus:border-gold focus:outline-none"
              />

              <p className="mt-1.5 text-[11px] leading-relaxed text-ivory/65">
                Placeholder dinamis:{' '}
                <code className="text-gold">{'{name}'}</code> untuk nama tamu,{' '}
                <code className="text-gold">{'{link}'}</code> untuk tautan unik.
              </p>

              <div className="mt-3 border border-gold/20 bg-sogan/80 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold/80">
                  Pratinjau Hasil (
                  {guestEntries.length > 0 ? guestEntries[0].name : 'Contoh'})
                </p>
                <p className="mt-1.5 max-h-28 overflow-y-auto whitespace-pre-line text-[11px] leading-relaxed text-ivory/75 [overflow-wrap:anywhere]">
                  {liveRenderedPreview}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-ivory">
                  Hasil Tautan ({guestEntries.length})
                </h2>
              </div>

              <button
                type="button"
                disabled={guestEntries.length === 0}
                onClick={handleCopyAllLinks}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-gold bg-gold px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-sogan transition-colors duration-200 hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copiedKey === 'all-links' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin Semua Link</span>
                  </>
                )}
              </button>
            </div>

            {guestEntries.length === 0 ? (
              <div className="mt-4 border border-gold/20 bg-ivory/95 p-6 text-center text-sogan">
                <p className="text-xs leading-relaxed text-charcoal">
                  Masukkan minimal satu nama tamu di kotak atas untuk membuat
                  tautan undangan dan pesan WhatsApp otomatis.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {guestEntries.map((entry, idx) => {
                  const linkCopied = copiedKey === `link-${entry.key}`;
                  const waCopied = copiedKey === `wa-${entry.key}`;
                  return (
                    <article
                      key={entry.key}
                      className="border border-bronze/35 bg-ivory p-4 text-sogan"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold text-sogan [overflow-wrap:anywhere]">
                          {idx + 1}. {entry.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {selectedSession !== 'all' && (
                            <span className="border border-bronze/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-bronze">
                              {selectedSessionObj?.label}
                            </span>
                          )}
                          {entry.phone && (
                            <span className="inline-flex items-center gap-1 border border-bronze/35 bg-sogan px-2 py-0.5 font-mono text-[10px] font-medium text-gold">
                              <Phone className="h-3 w-3" aria-hidden="true" />
                              <span>+{entry.phone}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-1.5 flex items-start gap-1.5 font-mono text-[11px] leading-snug text-bronze break-all">
                        <Link2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{entry.link}</span>
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(`link-${entry.key}`, entry.link)
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-sogan/30 bg-white/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-sogan transition-colors duration-200 hover:border-sogan hover:bg-sogan hover:text-ivory"
                        >
                          {linkCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-bronze"
                                aria-hidden="true"
                              />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(`wa-${entry.key}`, entry.waText)
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-bronze/40 bg-white/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal transition-colors duration-200 hover:border-sogan hover:bg-sogan hover:text-gold"
                        >
                          {waCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-bronze"
                                aria-hidden="true"
                              />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Pesan WA</span>
                            </>
                          )}
                        </button>

                        <a
                          href={entry.waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-sogan bg-sogan px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold transition-colors duration-200 hover:bg-gold hover:text-sogan"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kirim WA</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
