# ARCHITECTURE.md

## Tech Stack
- **Core:** React + Vite
- **Styling:** Tailwind CSS
- **Motion:** Framer Motion
- **Icons:** Lucide React
- **QR Code:** `qrcode.react` (e-pass / check-in tamu)

## Peta Folder
```text
public/
├── audio/
│   └── gending-jawa.mp3
├── images/
│   ├── bride-sekar.jpg
│   ├── groom-arya.jpg
│   └── gallery-{1..6}.jpg
└── video/
    └── cover.mp4        # Video sampul hasil render project terpisah remotion-video/
src/
├── data/
│   └── weddingData.js
├── services/
│   └── rsvpService.js
└── components/
    ├── Cover.jsx
    ├── Hero.jsx
    ├── Couple.jsx
    ├── Events.jsx
    ├── LoveStory.jsx
    ├── Gallery.jsx
    ├── Gift.jsx
    ├── Rsvp.jsx
    ├── AudioPlayer.jsx
    └── LinkGenerator.jsx
```

## Alur Data & Service Layer
- **Data-driven (`src/data/weddingData.js`):** Single source of truth untuk profil mempelai, orang tua, jadwal Akad/Panggih/Resepsi, filter sesi `?sesi=`, opsi video sampul `coverVideoUrl`, PIN `adminAccess`, tautan peta, lini masa cinta, galeri foto, data rekening/amplop digital, teks budaya Jawa, serta template pesan WA & opsi sesi `LinkGenerator.jsx`. Komponen hanya menerima dan merender data ini.
- **Portal Mempelai (`LinkGenerator.jsx`):** Dilindungi gerbang login PIN (`sessionStorage`) saat diakses via tombol footer **Portal Mempelai** atau `?mode=generator`, mendukung input massal `Nama | Nomor WA`, pilihan sesi `&sesi=`, dan editor template WA.
- **Service layer (`src/services/rsvpService.js`):** Mengelola baca/simpan ucapan & konfirmasi kehadiran (RSVP). Default memakai `localStorage` agar berjalan standalone, dibungkus antarmuka async-ready supaya mudah diganti backend/API tanpa mengubah komponen `Rsvp.jsx`.

## Spesifikasi Audio Dual-Mode (`AudioPlayer.jsx`)
1. **Mode Utama:** Memutar `/audio/gending-jawa.mp3` secara loop dengan kontrol play/pause mengambang.
2. **Fallback Otomatis:** Jika file MP3 gagal dimuat atau belum tersedia, sistem otomatis beralih ke sintesis **Web Audio API** yang memainkan tangga nada pentatonis Jawa (**Slendro** / **Pelog**) dengan envelope decay lembut menyerupai instrumen gamelan.
3. **Autoplay Policy:** Inisialisasi/unlock `AudioContext` dan pemutaran dilakukan saat interaksi pengguna pertama (tombol *Buka Undangan* di `Cover.jsx`).
