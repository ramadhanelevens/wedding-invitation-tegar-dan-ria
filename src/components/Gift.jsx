import { motion } from 'framer-motion';
import { Check, Copy, Gift as GiftIcon, MessageCircle, Package } from 'lucide-react';
import { useState } from 'react';
import { weddingData } from '../data/weddingData';
import { TornPaperEdge } from './Ornaments';

const SERENE_EASE = [0.22, 1, 0.36, 1];

export default function Gift() {
  const { accounts, physicalGift, whatsapp, intro } = weddingData.gift;
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, value) => {
    const cleanText = String(value).replace(/\s+/g, ' ').trim();
    try {
      await navigator.clipboard.writeText(cleanText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = cleanText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  const waHref = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.messageTemplate,
  )}`;

  return (
    <section
      id="gift"
      className="parchment-grain relative overflow-hidden text-white"
    >
      <TornPaperEdge direction="bottom" colorClass="bg-[#302218]" />

      <div className="px-5 py-12 sm:px-7 sm:py-14">
        {/* Kotak persegi #302218 mengapung di atas kertas batik krem ala dreamy-javanese */}
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(12px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SERENE_EASE }}
          className="mx-auto max-w-md bg-[#302218] px-5 py-8 text-center shadow-[0_14px_34px_rgba(48,34,24,0.3)] sm:px-6"
        >
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Send your gift
          </h2>
          <p className="mx-auto mt-2.5 max-w-xs text-xs leading-relaxed text-white/80">
            {intro}
          </p>

          <div className="mt-6 space-y-3 text-left">
            {accounts.map((account) => {
              const isCopied = copiedId === account.id;
              return (
                <div
                  key={account.id}
                  className="border border-white/20 bg-white/5 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/65">
                        {account.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-semibold text-white">
                        {account.bank}
                      </h3>
                    </div>
                    <GiftIcon
                      className="h-4 w-4 shrink-0 text-white/80"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-2.5 font-mono text-base font-medium tracking-wider tabular-nums text-white">
                    {account.accountNumber}
                  </p>
                  <p className="mt-0.5 text-xs text-white/75">
                    a.n. {account.accountHolder}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        account.id,
                        account.accountNumber.replace(/\s+/g, ''),
                      )
                    }
                    className="mt-3.5 inline-flex cursor-pointer items-center gap-2 border border-white bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#302218] transition-opacity hover:opacity-90"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Nomor</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-4 border border-white/20 bg-white/5 p-4 text-left">
            <div className="flex items-center gap-2 text-white">
              <Package className="h-4 w-4" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                Kirim Kado Fisik
              </p>
            </div>
            <p className="mt-2 text-sm font-medium text-white">
              {physicalGift.recipient}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/80">
              {physicalGift.address}
            </p>
            <p className="mt-1 text-xs text-white/75">{physicalGift.phone}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'physical-address',
                    `${physicalGift.recipient} — ${physicalGift.address} (${physicalGift.phone})`,
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 border border-white/60 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#302218]"
              >
                {copiedId === 'physical-address' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin Alamat</span>
                  </>
                )}
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#302218] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>make a gift now</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <TornPaperEdge direction="top" colorClass="bg-[#302218]" />
    </section>
  );
}
