# catur@kumtura — 16 Weeks of Learning & Growing

Website personal internship journal yang dibangun dengan **Astro (Static Site Generation)** untuk mendokumentasikan 16 minggu perjalanan magang (`24 Agustus – 13 Desember 2026`) di **Kumtura Digital Solutions** oleh **Ayu Ngurah Catur Aprillia Dewi**.

## Fitur Utama

- **Branding & Identitas Visual**: Logo kustom `catur@kumtura` (`/logo-mark.svg`) dengan palet **Oxford Navy (`#14213D`)**, aksen **Warm Amber (`#FBBF24`)**, dan tipografi `Plus Jakarta Sans`, `Inter`, serta `DM Mono`.
- **Homepage**: Full-bleed hero image slideshow otomatis (membaca seluruh foto di `public/images/hero/` dengan indikator bullet), sorotan **Featured Journal**, ringkasan 4 area **Learning Overview**, dan ajakan menuju arsip mingguan.
- **About Me**: Profil mahasiswa (S1 Sistem Informasi, Universitas Pendidikan Ganesha), latar belakang dan tujuan magang, serta 4 bidang teknologi yang dikembangkan.
- **Weekly Journal**: Arsip lengkap 16 artikel mingguan (`Minggu 1` hingga `Minggu 16`) dengan filter kategori interaktif (*Learning*, *Digital Marketing*, *WordPress*, *System Testing*, *Backend Development*, *Web Development*, *Fullstack Development*).
- **Journal Detail & Galeri Lightbox**: Halaman statis `/journal/week-01` sampai `/journal/week-16` lengkap dengan foto cover, deteksi otomatis foto tambahan di `public/images/journal/` sebagai galeri **Dokumentasi Minggu Ini**, fitur **lightbox** klik-perbesar (dukungan keyboard `Esc`, `←`, `→`), serta navigasi Previous/Next Week.
- **What I Learned**: 8 kartu keterampilan ringkas berisi poin pembelajaran, daftar tools (*Astro*, *Laravel 12*, *Golang*, *PostgreSQL*, *pgAdmin4*, *Midtrans Sandbox*, *Google OAuth*, *Google Drive API*, *WordPress*, *cPanel*, *Vercel*), dan tautan cepat ke jurnal terkait (`W1`–`W16`).
- **Reflection**: Refleksi editorial 16 minggu berisi pengalaman menyeluruh dengan kolase foto, momen berkesan (termasuk proyek website rental, Alisha Rent, dan platform undangan digital B2B **InviteU**), tantangan dan pendekatan penyelesaian, peningkatan keterampilan, serta target pengembangan selanjutnya.
- **SEO & Performa**: Metadata unik di seluruh 21 halaman statis, Open Graph, semantic HTML, `sitemap-index.xml` otomatis via `@astrojs/sitemap`, dan `robots.txt`.

## Tech Stack

- **Framework:** Astro 5 (`output: 'static'`)
- **Styling:** Vanilla CSS dengan CSS Custom Properties (`variables.css`, `global.css`)
- **Konten:** Astro Content Collections (Markdown + validasi skema Zod)
- **Ikon:** `lucide-astro`
- **SEO:** `@astrojs/sitemap`, Open Graph, `robots.txt`
- **Deployment:** Vercel

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Build produksi dan preview lokal:

```bash
npm run build
npm run preview
```

## Struktur Proyek

```text
blog-magang/
├── .agents/
│   ├── rules/antislop.md
│   └── skills/                # 7 skill anti-slop untuk kualitas UI, copy, & aksesibilitas
├── public/
│   ├── images/
│   │   ├── hero/              # Foto slideshow hero & kolase Reflection
│   │   ├── journal/           # Foto cover & dokumentasi week-01 .. week-16
│   │   ├── profile/           # Foto profil (profile.jpeg)
│   │   └── projects/          # Diagram/aset proyek
│   ├── logo-mark.svg          # Logo & favicon catur@kumtura
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Brand.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── JournalCard.astro
│   │   ├── Navbar.astro
│   │   ├── ProgressOverview.astro
│   │   └── SectionTitle.astro
│   ├── content/
│   │   └── journal/           # week-01.md .. week-16.md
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

## Pengelolaan Konten & Foto

- **Foto Hero:** Tambah atau hapus file gambar (`.jpg`, `.jpeg`, `.png`, `.webp`) di `public/images/hero/`. Slideshow di `Hero.astro` dan kolase di `reflection.astro` akan mendeteksinya otomatis saat build.
- **Foto Dokumentasi Jurnal:** Simpan foto dengan pola nama `week-XX.1.png`, `week-XX.2.png`, dst. di `public/images/journal/`. Pilih salah satu sebagai `thumbnail` di frontmatter `.md`, dan foto lainnya otomatis muncul pada galeri **Dokumentasi Minggu Ini** + lightbox.
- **URL Produksi (Vercel):** Setelah deploy ke Vercel, sesuaikan properti `site` di `astro.config.mjs` dan `Sitemap:` di `public/robots.txt` dengan domain produksi yang aktif.
