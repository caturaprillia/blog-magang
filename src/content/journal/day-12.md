---
title: "Debugging and Troubleshooting"
description: "Melatih proses debugging sistematis untuk menyelesaikan masalah rute, gaya CSS, error JavaScript, dan peringatan saat proses build."
day: 12
date: "2026-12-12"
category: "System Testing"
thumbnail: "/images/journal/day-12.svg"
thumbnailAlt: "Dokumentasi Day 12 — Debugging and Troubleshooting"
tags: ["debugging", "troubleshooting", "devtools"]
tools: ["DevTools Console", "Astro CLI", "TypeScript", "Git"]
featured: false
---

## Introduction / Overview

Hari kedua belas digunakan untuk memperbaiki temuan dari pengujian hari sebelumnya serta membiasakan metode troubleshooting yang berbasis data log dan reproduksi masalah.

## Daily Activities

- Memeriksa console browser di seluruh halaman untuk memastikan tidak ada runtime error JavaScript.
- Memvalidasi tipe data TypeScript pada komponen Astro dan skema Content Collection.
- Memperbaiki detail spasi pada tampilan mobile menu saat ukuran layar berubah dari mobile ke desktop.
- Mendokumentasikan langkah reproduksi dan perbaikan untuk setiap masalah yang ditemukan.

## Development Process

Setiap kali menemukan perilaku yang tidak sesuai, saya mengisolasi penyebabnya terlebih dahulu—apakah berasal dari data Markdown, markup HTML, aturan CSS, atau skrip klien—sebelum mengubah kode.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `DevTools Console`, `Astro CLI`, `TypeScript`, `Git`.

## Challenges and Solutions

- **Tantangan:** Menu mobile sempat tetap terbuka ketika jendela browser diperbesar melewati breakpoint 768px lalu dikecilkan kembali.
- **Solusi:** Saya menambahkan event listener `resize` pada skrip `Navbar.astro` untuk menutup drawer mobile secara otomatis saat lebar layar mencapai 768px ke atas.

## What I Learned

- Mencari akar masalah jauh lebih cepat daripada mencoba perbaikan acak.
- Pemeriksaan tipe statis membantu menangkap kesalahan properti sebelum aplikasi dijalankan.
- Menangani transisi ukuran layar menjaga perilaku komponen navigasi tetap konsisten.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-12.svg" alt="Proses pelacakan dan perbaikan temuan bug dari tahap pengujian." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 12: Proses pelacakan dan perbaikan temuan bug dari tahap pengujian.</figcaption>
</figure>
