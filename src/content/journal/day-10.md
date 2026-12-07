---
title: "Website Optimization"
description: "Mengoptimalkan performa muat halaman melalui efisiensi aset gambar, atribut width/height eksplisit, lazy loading, dan pengurangan script."
day: 10
date: "2026-12-10"
category: "SEO"
thumbnail: "/images/journal/day-10.svg"
thumbnailAlt: "Dokumentasi Day 10 — Website Optimization"
tags: ["performance", "optimization", "lighthouse"]
tools: ["Chrome DevTools", "Lighthouse", "SVG", "CSS3"]
featured: true
---

## Introduction / Overview

Hari kesepuluh berfokus pada performa website. Targetnya adalah memastikan setiap halaman terbuka ringan bahkan pada koneksi terbatas, tanpa pergeseran tata letak saat gambar dan font dimuat.

## Daily Activities

- Menambahkan atribut `width`, `height`, dan `loading="lazy"` pada gambar kartu jurnal.
- Menggunakan `preconnect` untuk Google Fonts agar negosiasi koneksi lebih cepat.
- Mengoptimalkan aset ilustrasi ke format SVG ringan agar ukuran halaman tetap kecil.
- Menambahkan dukungan `@media (prefers-reduced-motion: reduce)` pada animasi CSS.

## Development Process

Saya memeriksa ukuran aset di folder `public/images/` serta menguji beban JavaScript yang dikirim ke browser. Karena Astro secara default mengirim nol JavaScript untuk komponen statis, hanya skrip menu mobile dan filter kategori yang dimuat di klien.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Chrome DevTools`, `Lighthouse`, `SVG`, `CSS3`.

## Challenges and Solutions

- **Tantangan:** Gambar thumbnail berpotensi menyebabkan layout shift (CLS) sebelum file selesai diunduh.
- **Solusi:** Saya menetapkan `aspect-ratio: 16 / 9` pada pembungkus media serta mencantumkan dimensi `width` dan `height` eksplisit pada tag `<img>`.

## What I Learned

- Menghindari JavaScript yang tidak perlu adalah cara paling efektif menjaga kecepatan halaman.
- Dimensi gambar eksplisit mencegah lompatan tata letak saat halaman dirender.
- Menghormati preferensi `prefers-reduced-motion` adalah bagian penting dari kualitas antarmuka.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-10.svg" alt="Audit optimasi aset, stabilitas layout, dan kecepatan muat halaman." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 10: Audit optimasi aset, stabilitas layout, dan kecepatan muat halaman.</figcaption>
</figure>
