---
title: "Understanding API Integration"
description: "Memahami proses integrasi API antara frontend dan backend menggunakan Fetch API, penanganan state loading/error, dan validasi skema data."
day: 7
date: "2026-12-07"
category: "Backend Development"
thumbnail: "/images/journal/day-07.svg"
thumbnailAlt: "Dokumentasi Day 07 — Understanding API Integration"
tags: ["api", "fetch", "json"]
tools: ["JavaScript ES6", "Fetch API", "Postman", "Zod"]
featured: true
---

## Introduction / Overview

Pada hari ketujuh, saya mempelajari cara frontend mengambil dan memvalidasi data dari API maupun content collection. Fokus utama adalah memastikan aplikasi tetap stabil ketika data kosong atau terjadi kegagalan jaringan.

## Daily Activities

- Mempraktikkan pemanggilan endpoint REST menggunakan `fetch` dengan `async/await`.
- Menangani tiga kondisi utama antarmuka: loading, data berhasil dimuat, dan pesan error.
- Mempelajari validasi skema frontmatter pada Astro Content Collections menggunakan Zod.
- Memeriksa header request dan payload response melalui tab Network di DevTools.

## Development Process

Saya menghubungkan halaman percobaan ke endpoint lokal yang dibuat pada hari kelima, lalu mensimulasikan respons `404` dan timeout. Setelah itu, konsep validasi skema yang sama saya terapkan pada `src/content.config.ts` untuk memvalidasi seluruh artikel harian.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `JavaScript ES6`, `Fetch API`, `Postman`, `Zod`.

## Challenges and Solutions

- **Tantangan:** Sempat terjadi error saat parsing JSON karena server mengembalikan halaman error HTML ketika URL endpoint salah ketik.
- **Solusi:** Saya selalu memeriksa `response.ok` terlebih dahulu sebelum memanggil `response.json()` dan menampilkan pesan kesalahan yang jelas.

## What I Learned

- Pengecekan `response.ok` mencegah crash akibat kegagalan parsing respons non-JSON.
- Validasi skema data sejak tahap build (dengan Zod) menangkap kesalahan metadata lebih awal.
- Tab Network di browser adalah alat utama untuk memverifikasi integrasi API secara objektif.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-07.svg" alt="Alur integrasi API dan validasi skema data untuk konten terstruktur." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 07: Alur integrasi API dan validasi skema data untuk konten terstruktur.</figcaption>
</figure>
