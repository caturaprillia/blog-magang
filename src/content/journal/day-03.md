---
title: "Exploring Web Development"
description: "Mengeksplorasi arsitektur pengembangan web modern, peran HTML semantik, CSS terstruktur, serta pendekatan Static Site Generation."
day: 3
date: "2026-12-03"
category: "Web Development"
thumbnail: "/images/journal/day-03.svg"
thumbnailAlt: "Dokumentasi Day 03 — Exploring Web Development"
tags: ["web-development", "architecture", "ssg"]
tools: ["Astro", "HTML5", "CSS3", "Node.js"]
featured: false
---

## Introduction / Overview

Hari ketiga masuk ke fondasi teknis pengembangan web. Saya mempelajari perbedaan antara situs statis (SSG) dan rendering server, serta alasan situs konten seperti blog dokumentasi sangat cocok menggunakan pendekatan statis.

## Daily Activities

- Mengkaji arsitektur Static Site Generation (SSG) menggunakan Astro.
- Membandingkan performa halaman HTML statis dengan aplikasi client-side rendering.
- Mempelajari pemisahan konten Markdown dari komponen tampilan.
- Menyusun draf struktur folder untuk proyek INTERN.LOG.

## Development Process

Saya memetakan alur build dari file Markdown menuju halaman HTML statis. Dengan memisahkan data artikel di `src/content/journal/` dan tampilan di `src/layouts/`, pemeliharaan kode menjadi jauh lebih sederhana.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Astro`, `HTML5`, `CSS3`, `Node.js`.

## Challenges and Solutions

- **Tantangan:** Menentukan batas pemisahan antara komponen yang benar-benar perlu reusable dan bagian yang cukup ditulis langsung pada halaman.
- **Solusi:** Saya hanya mengekstrak elemen yang dipakai berulang lintas halaman seperti Navbar, Footer, SectionTitle, dan JournalCard.

## What I Learned

- SSG menghasilkan waktu muat awal yang cepat karena halaman sudah dirender saat build.
- Pemisahan konten dan presentasi memudahkan penambahan artikel baru tanpa menyentuh kode tampilan.
- Struktur folder yang konsisten sejak awal mengurangi utang teknis.

## Documentation / Screenshots

<figure>
  <img src="/images/projects/architecture.svg" alt="Diagram arsitektur pipeline Static Site Generation untuk INTERN.LOG." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 03: Diagram arsitektur pipeline Static Site Generation untuk INTERN.LOG.</figcaption>
</figure>
