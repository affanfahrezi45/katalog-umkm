# Lokana Jepara — Direktori UMKM & Wisata Lokal Terkurasi

Website direktori interaktif untuk menemukan rekomendasi kuliner pesisir, kafe ramah WFC, destinasi wisata alam, hingga sentra kerajinan ukir dan tenun ikat Troso di Kabupaten Jepara.

## Fitur Utama

- **Beranda (`/`):** Hero section, grid kategori UMKM & wisata, widget cuaca, tempat unggulan, serta rekomendasi rute perjalanan (*itinerary*).
- **Jelajah / Explore (`/explore`):** Pencarian, filter kategori, pengurutan (*sorting*), deteksi lokasi terdekat (*location-aware*), dan fitur **Surprise Me** untuk rekomendasi acak.
- **Detail Tempat (`/explore/[slug]`):** Galeri foto, status jam buka real-time, kartu info sticky, sorotan harga, serta tombol bagikan.
- **Rute Perjalanan (`/rute`):** Panduan rute kunjungan terkurasi di sekitar Jepara.
- **Pendaftaran UMKM (`/daftar`):** Formulir pengajuan untuk pelaku usaha lokal agar dapat masuk ke dalam direktori.

## Teknologi yang Digunakan

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Library UI:** [React 19](https://react.dev/)
- **Bahasa:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Font:** `Plus Jakarta Sans` & `Inter` (`next/font/google`)

## Struktur Proyek

```text
src/
├── app/                # Halaman App Router (/, /explore, /explore/[slug], /rute, /daftar)
├── components/         # Komponen UI modular (home, explore, detail, daftar, layout, ui)
├── data/               # Data statis tempat (places.ts) & rute (itineraries.ts)
├── types/              # Definisi tipe TypeScript (place.ts)
└── utils/              # Utilitas jarak, waktu/jam buka, dan styling kategori
```

## Menjalankan Secara Lokal

1. **Clone repository**
   ```bash
   git clone https://github.com/affanfahrezi45/katalog-umkm.git
   cd katalog-umkm
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan server development**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

## Script Tersedia

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run dev` | Menjalankan server development |
| `npm run build` | Build aplikasi untuk produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |
