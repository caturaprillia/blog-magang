---
title: "Exploring Frontend Development"
description: "Membangun komponen antarmuka responsif menggunakan CSS Grid dan Flexbox, serta menyusun kartu jurnal dan menu navigasi mobile."
day: 6
date: "2026-12-06"
category: "Frontend Development"
thumbnail: "/images/journal/day-06.svg"
thumbnailAlt: "Dokumentasi Day 06 — Exploring Frontend Development"
tags: ["frontend", "css-grid", "responsive"]
tools: ["HTML5", "CSS Grid", "Flexbox", "JavaScript"]
featured: false
---

## Introduction / Overview

Hari keenam berfokus pada pengembangan antarmuka pengguna (UI). Saya mengerjakan komponen `Hero`, `ProgressOverview`, dan `JournalCard`, lalu memastikan tata letaknya beradaptasi dengan baik di layar kecil maupun lebar.

## Daily Activities

- Menyusun layout hero dua kolom asimetris pada desktop yang menumpuk rapi di mobile.
- Membangun komponen `JournalCard.astro` berisi nomor hari, thumbnail, tanggal, kategori, judul, ringkasan, dan tautan Read More.
- Mengimplementasikan tombol hamburger menu yang dapat ditutup dengan tombol Escape.
- Menambahkan indikator halaman aktif pada navbar.

## Development Process

Pendekatan yang digunakan adalah mobile-first: gaya dasar ditulis untuk layar 320px terlebih dahulu, lalu diperluas dengan media query di `768px` (tablet) dan `1024px` (desktop).

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `HTML5`, `CSS Grid`, `Flexbox`, `JavaScript`.

## Challenges and Solutions

- **Tantangan:** Pada lebar layar sekitar 360px, baris metadata tanggal dan badge kategori pada kartu jurnal sempat berdempetan.
- **Solusi:** Saya menggunakan `flex-wrap: wrap` dengan `gap` yang terukur agar elemen turun rapi ke baris berikutnya tanpa memicu horizontal overflow.

## What I Learned

- Pendekatan mobile-first mencegah banyak masalah overflow saat pengujian responsif.
- Komponen yang menerima props terdefinisi jelas lebih mudah dipakai ulang dalam variasi tampilan.
- Navigasi mobile perlu mendukung aksesibilitas keyboard (`aria-expanded`, `aria-controls`, dan tombol Escape).

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-06.svg" alt="Pengembangan komponen antarmuka responsif lintas breakpoint." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 06: Pengembangan komponen antarmuka responsif lintas breakpoint.</figcaption>
</figure>
