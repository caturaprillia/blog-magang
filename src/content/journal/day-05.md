---
title: "Learning Backend Development"
description: "Mempelajari konsep dasar backend development, perancangan endpoint REST, validasi payload, dan pengelolaan status kode HTTP."
day: 5
date: "2026-12-05"
category: "Backend Development"
thumbnail: "/images/journal/day-05.svg"
thumbnailAlt: "Dokumentasi Day 05 — Learning Backend Development"
tags: ["backend", "nodejs", "rest-api"]
tools: ["Node.js", "Express", "REST API", "Postman"]
featured: false
---

## Introduction / Overview

Meskipun proyek blog magang bersifat statis, hari kelima digunakan untuk memahami sisi backend yang dikerjakan tim Kumtura Digital Solutions agar saya mengerti bagaimana data disiapkan sebelum dikonsumsi frontend.

## Daily Activities

- Mempelajari pola pemisahan route, controller, dan service pada aplikasi Node.js.
- Menganalisis struktur request dan response JSON pada endpoint daftar artikel.
- Mempelajari penggunaan status kode HTTP yang tepat (`200`, `201`, `400`, `404`, `500`).
- Menguji endpoint contoh secara lokal menggunakan Postman.

## Development Process

Saya membuat server percobaan kecil dengan dua endpoint `GET` dan satu endpoint `POST` yang dilengkapi validasi field wajib. Setiap respons dibungkus dalam format JSON yang konsisten agar mudah diproses di sisi klien.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Node.js`, `Express`, `REST API`, `Postman`.

## Challenges and Solutions

- **Tantangan:** Kesulitan memahami bagaimana menangani input yang tidak lengkap tanpa membuat server berhenti merespons.
- **Solusi:** Saya menambahkan pemeriksaan validasi di awal handler dan mengembalikan status `400 Bad Request` beserta pesan field yang kurang.

## What I Learned

- Struktur response API yang konsisten mengurangi logika bercabang di sisi frontend.
- Validasi data harus selalu dilakukan di sisi server meskipun frontend sudah memiliki validasi form.
- Status kode HTTP membawa informasi penting untuk debugging dan penanganan error.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-05.svg" alt="Catatan pembelajaran pola routing dan respons JSON pada backend." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 05: Catatan pembelajaran pola routing dan respons JSON pada backend.</figcaption>
</figure>
