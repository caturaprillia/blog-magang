---
title: "Learning SEO Implementation"
description: "Menerapkan praktik SEO teknis: metadata unik per halaman, Open Graph, struktur heading semantik, sitemap.xml, dan robots.txt."
day: 9
date: "2026-12-09"
category: "SEO"
thumbnail: "/images/journal/day-09.svg"
thumbnailAlt: "Dokumentasi Day 09 — Learning SEO Implementation"
tags: ["seo", "metadata", "sitemap"]
tools: ["Astro Sitemap", "Open Graph", "Semantic HTML", "Robots.txt"]
featured: false
---

## Introduction / Overview

Hari kesembilan membahas bagaimana mesin pencari membaca dan mengindeks halaman web. Saya menerapkan seluruh kebutuhan SEO dasar pada `BaseLayout.astro` dan konfigurasi Astro.

## Daily Activities

- Menambahkan `<title>` unik, `<meta name="description">`, dan `<link rel="canonical">` pada setiap halaman.
- Melengkapi tag Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) serta Twitter Card.
- Mengintegrasikan `@astrojs/sitemap` di `astro.config.mjs` untuk membuat sitemap otomatis saat build.
- Membuat file `public/robots.txt` dan mengaudit hierarki heading `<h1>` hingga `<h3>` di seluruh halaman.

## Development Process

Saya memeriksa setiap file di `src/pages/` untuk memastikan hanya ada satu `<h1>` per halaman dan setiap gambar memiliki atribut `alt` yang menjelaskan isi gambar secara spesifik.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Astro Sitemap`, `Open Graph`, `Semantic HTML`, `Robots.txt`.

## Challenges and Solutions

- **Tantangan:** URL canonical sempat menghasilkan path relatif karena properti `site` belum ditetapkan pada konfigurasi Astro.
- **Solusi:** Saya menambahkan URL produksi pada `site` di `astro.config.mjs` sehingga canonical URL dan sitemap terbentuk sebagai URL absolut yang valid.

## What I Learned

- SEO teknis yang baik dimulai dari struktur HTML semantik yang bersih.
- Sitemap otomatis dan `robots.txt` membantu crawler menemukan seluruh halaman artikel harian.
- Deskripsi meta yang spesifik lebih berguna daripada deskripsi umum yang sama di semua halaman.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-09.svg" alt="Implementasi metadata SEO, Open Graph, sitemap, dan robots.txt." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 09: Implementasi metadata SEO, Open Graph, sitemap, dan robots.txt.</figcaption>
</figure>
