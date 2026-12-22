# TASKS.md

Checklist progres pengembangan **Luxury Javanese Wedding Invitation**.

## Fase 0 — Setup Environment & Skills
- [x] Evaluasi & pasang plugin/skill relevan (`Superpowers`, `caveman` tanpa proxy, UI/UX & motion dari `Lenzx999`)
- [x] Verifikasi `rtk` CLI (`rtk 1.3.0`)
- [x] Buat konteks awal project

## Fase 1 — Dokumentasi & Inisialisasi Project
- [x] Pecah dokumentasi menjadi `AGENTS.md`, `ARCHITECTURE.md`, `DESIGN.md`, `TASKS.md` dan hapus `SKILL.md`
- [x] Inisialisasi project React + Vite + Tailwind CSS
- [x] Pasang dependencies: `framer-motion`, `lucide-react`, `qrcode.react`
- [x] Verifikasi `vite build` awal bersih

## Fase 2 — Fondasi Data, Service & Design System
- [x] Konfigurasi Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `Noto Sans Javanese`) & token warna Tailwind
- [x] Buat `src/data/weddingData.js`
- [x] Buat `src/services/rsvpService.js` (default `localStorage`)
- [x] Siapkan utilitas SVG ornamen Gunungan Wayang & watermark batik Kawung/Parang (`5–8%`)

## Fase 3 — Implementasi Komponen Inti
- [x] `Cover.jsx` (amplop pembuka, nama tamu `?to=`, tombol Buka Undangan)
- [x] `Hero.jsx` & `Couple.jsx`
- [x] `Events.jsx` (Akad, Panggih, Resepsi + link peta)
- [x] `LoveStory.jsx` & `Gallery.jsx`
- [x] `Gift.jsx` (amplop digital + salin rekening)
- [x] `Rsvp.jsx` (form RSVP, daftar ucapan, QR e-pass `qrcode.react`)
- [x] `AudioPlayer.jsx` (dual-mode MP3 + fallback Web Audio API Slendro/Pelog)

## Fase 4 — Integrasi, Responsivitas & Audit
- [x] Rakit seluruh section di `App.jsx` dengan alur scroll mulus
- [x] Uji responsivitas `360px–430px` dan edge cases (`break-ui`)
- [x] Audit animasi & visual (`review-animations`, `antislop-ui`)

## Fase 5 — Verifikasi Akhir & Utilitas
- [x] Uji `vite build` bersih tanpa error
- [x] `LinkGenerator.jsx` (Portal Mempelai PIN `sessionStorage`, batch `Nama | Nomor WA`, editor template, filter `?sesi=`)
- [x] Opsi video sampul (`coverVideoUrl` di `Cover.jsx`) & filter sesi tamu (`?sesi=` di `Events.jsx`)
- [ ] Verifikasi manual di browser: alur Cover -> Audio -> RSVP -> QR Code -> Portal Mempelai
