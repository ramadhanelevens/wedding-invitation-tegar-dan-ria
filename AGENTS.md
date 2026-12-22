# AGENTS.md

Aturan kerja wajib untuk seluruh agen di repositori ini.

## Aturan Utama
1. **Baca sebelum edit:** Selalu baca file terkait terlebih dahulu sebelum memodifikasi.
2. **Fokus ruang lingkup:** Jangan ubah file atau kode di luar tugas yang diminta.
3. **Terminal wajib `rtk`:** Gunakan prefix `rtk` untuk perintah CLI (`rtk npm ...`, `rtk git ...`, `rtk npx ...`) agar output ringkas & hemat token.
4. **Gaya komunikasi:** Jawab ringkas gaya **caveman** — langsung inti, nol basa-basi, fakta teknis utuh.
5. **Dilarang hardcode data:** Semua data pasangan, acara, lokasi, cerita, galeri, dan rekening hadiah wajib berasal dari `src/data/weddingData.js`.
6. **Dilarang tambah dependency tanpa izin:** Jangan install library/package baru di luar `react`, `react-dom`, `vite`, `tailwindcss`, `framer-motion`, `lucide-react`, `qrcode.react` tanpa persetujuan user.

## Definition of Done (DoD)
- `vite build` berjalan bersih tanpa error.
- Layout teruji responsif pada rentang mobile `360px–430px` hingga desktop tanpa overflow horizontal.

## Dokumen Terkait
- Arsitektur & peta folder: `ARCHITECTURE.md`
- Token visual & estetika: `DESIGN.md`
- Progres fase pengerjaan: `TASKS.md`
