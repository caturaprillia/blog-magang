# INTERN.LOG — 16 Days of Learning & Growing

Website personal internship journal yang dibangun dengan **Astro (Static Site Generation)** untuk mendokumentasikan 16 hari kegiatan magang di **Kumtura Digital Solutions**.

## Fitur Utama

- **Homepage**: Hero editorial, ringkasan progress 16 hari, catatan pilihan (Featured Journal), ikhtisar 4 area pembelajaran, dan ajakan menuju arsip harian.
- **About Me**: Profil mahasiswa, latar belakang akademik, tujuan magang, dan bidang teknologi yang dikembangkan.
- **Daily Journal**: Daftar lengkap Day 01–Day 16, indikator progress 16 hari, serta filter interaktif berdasarkan kategori.
- **Journal Detail**: Halaman statis untuk setiap artikel harian (`/journal/day-01` s.d. `/journal/day-16`) lengkap dengan struktur 7 bagian dan navigasi Previous/Next Day.
- **What I Learned**: Rangkuman 9 kategori keterampilan, tools yang digunakan, dan tautan langsung ke jurnal terkait.
- **Reflection**: Evaluasi menyeluruh, momen berkesan, tantangan dan solusi, peningkatan skill, serta target belajar selanjutnya.
- **SEO & Performa**: Metadata unik per halaman, Open Graph, semantic HTML, `sitemap-index.xml` otomatis via `@astrojs/sitemap`, `robots.txt`, serta aset SVG ringan.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Build produksi dan preview:

```bash
npm run build
npm run preview
```

## Struktur Proyek

```text
c:\blog-magang/
├── .agents/
│   ├── rules/antislop.md
│   └── skills/                # 7 skill anti-slop dari github.com/miqdadbadjuber/anti-slop
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── journal/
│   │   └── projects/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── JournalCard.astro
│   │   ├── Navbar.astro
│   │   ├── ProgressOverview.astro
│   │   └── SectionTitle.astro
│   ├── content/
│   │   └── journal/           # day-01.md .. day-16.md
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── JournalLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── learning.astro
│   │   ├── reflection.astro
│   │   └── journal/
│   │       ├── index.astro
│   │       └── [...slug].astro
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   └── content.config.ts
├── DESIGN.md
├── astro.config.mjs
└── package.json
```

## Menyesuaikan Konten

- **Profil**: Edit `src/pages/about.astro` dan ganti `public/images/profile/avatar.svg` dengan foto asli.
- **Artikel Harian**: Edit file Markdown di `src/content/journal/day-01.md` sampai `day-16.md` serta ganti gambar dokumentasi di `public/images/journal/`.
- **URL Produksi**: Sesuaikan properti `site` di `astro.config.mjs` dan `Sitemap:` di `public/robots.txt` saat deploy ke Vercel.
