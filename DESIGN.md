# DESIGN.md

Tema visual: **Luxury Javanese** (anggun, sakral, kontras tinggi, bebas kesan murahan/klise AI).

## Palet Warna
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| Deep Sogan | `#1B1612` | Latar utama gelap |
| Warm Ivory | `#FAF7F2` | Latar terang / teks utama di atas gelap |
| Champagne Gold | `#C5A059` | Aksen utama, CTA, garis bingkai, ikon sorotan |
| Muted Bronze | `#9E7B3B` | Aksen sekunder, border halus, label minor |
| Espresso Charcoal | `#2C221E` | Surface kartu, panel, form input |

## Tipografi
- **Display / Headings:** `Cormorant Garamond`
- **Body / UI:** `Plus Jakarta Sans`
- **Aksara Jawa:** `Noto Sans Javanese`

## Ornamen Budaya
- **Gunungan Wayang SVG:** Siluet garis tipis sebagai pembatas antar bagian atau bingkai vokal.
- **Watermark Batik Kawung / Parang:** Pola latar halus dengan **opasitas 5–8%** agar tekstur keraton terasa tanpa mengganggu keterbacaan teks.

## Motion (Framer Motion)
- **Kurva standar:** `[0.22, 1, 0.36, 1]` (halus, tenang, dan khidmat; tanpa spring membal/playful).
- **Cover tirai keluar:** durasi `1.4s` (`y: '-100%'`).
- **Scroll-reveal tiap section:** durasi `0.95s–1.0s`, jarak geser kecil (`y: 8–10px`), dan stagger tenang (`0.10s–0.14s`).
- **Gallery Lightbox:** durasi `0.45s` (`opacity` + `scale: 0.96 -> 1`), transisi pindah foto `0.38s`.
- Selalu menghormati `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).
