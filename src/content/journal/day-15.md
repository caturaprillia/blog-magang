---
title: "Project Evaluation and Testing"
description: "Melakukan evaluasi akhir proyek bersama mentor, menjalankan verifikasi build produksi, serta memeriksa seluruh checklist pengujian sistem."
day: 15
date: "2026-12-15"
category: "Evaluation"
thumbnail: "/images/journal/day-15.svg"
thumbnailAlt: "Dokumentasi Day 15 — Project Evaluation and Testing"
tags: ["evaluation", "testing", "build"]
tools: ["Astro Build", "Astro Preview", "Chrome DevTools", "Lighthouse"]
featured: false
---

## Introduction / Overview

Pada hari kelima belas, proyek INTERN.LOG menjalani evaluasi akhir sebelum penutupan magang. Seluruh butir pada System Testing Checklist diuji pada hasil build produksi (`npm run build`).

## Daily Activities

- Menjalankan `npm run build` dan memeriksa output halaman statis serta `sitemap-index.xml` di folder `dist/`.
- Menjalankan `npm run preview` untuk menguji situs seperti pada lingkungan produksi.
- Memverifikasi seluruh tautan internal, navigasi mobile, filter kategori, dan gambar dokumentasi.
- Mempresentasikan hasil website kepada mentor untuk mendapatkan evaluasi akhir.

## Development Process

Pengujian akhir dilakukan pada hasil build produksi, bukan hanya mode development, karena perilaku bundling CSS, generasi sitemap, dan resolusi aset baru terlihat penuh pada tahap produksi.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Astro Build`, `Astro Preview`, `Chrome DevTools`, `Lighthouse`.

## Challenges and Solutions

- **Tantangan:** Memastikan seluruh halaman statis ter-generate tanpa peringatan skema maupun tautan yang mengarah ke 404.
- **Solusi:** Saya memverifikasi daftar file HTML di folder `dist/` dan memeriksa setiap rute utama serta seluruh 16 halaman detail jurnal.

## What I Learned

- Selalu uji hasil `build` dan `preview` sebelum melakukan deployment ke produksi.
- Evaluasi terstruktur memberi gambaran objektif mengenai kekuatan proyek dan ruang perbaikan ke depan.
- Persiapan demo yang rapi memudahkan mentor dan dosen pembimbing menilai hasil kerja.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-15.svg" alt="Evaluasi akhir build produksi dan verifikasi System Testing Checklist." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 15: Evaluasi akhir build produksi dan verifikasi System Testing Checklist.</figcaption>
</figure>
