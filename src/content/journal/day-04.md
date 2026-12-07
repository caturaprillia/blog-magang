---
title: "Introduction to Website Development"
description: "Menyusun fondasi proyek website, layout dasar, variabel warna Deep Navy, serta sistem tipografi Plus Jakarta Sans, Inter, dan DM Mono."
day: 4
date: "2026-12-04"
category: "Web Development"
thumbnail: "/images/journal/day-04.svg"
thumbnailAlt: "Dokumentasi Day 04 — Introduction to Website Development"
tags: ["astro", "design-tokens", "layout"]
tools: ["Astro", "CSS Custom Properties", "Google Fonts", "VS Code"]
featured: false
---

## Introduction / Overview

Hari keempat berfokus pada implementasi fondasi website. Saya menyiapkan `BaseLayout.astro`, file `variables.css` untuk token warna dan spasi, serta menata struktur semantik halaman utama.

## Daily Activities

- Menginisialisasi struktur direktori proyek `src/components`, `src/layouts`, `src/pages`, dan `src/styles`.
- Mendefinisikan variabel CSS untuk palet warna Deep Navy (`#142746`), Steel Blue (`#243F65`), Soft Blue (`#DCE8F5`), dan Off White (`#F5F7FA`).
- Mengintegrasikan Google Fonts untuk heading, body text, dan label monospaced.
- Membangun kerangka `BaseLayout.astro` dengan tag semantik `<header>`, `<main>`, dan `<footer>`.

## Development Process

Setiap nilai warna, ukuran font, radius sudut, dan jarak disimpan pada `variables.css` agar seluruh komponen merujuk ke satu sumber kebenaran. Setelah itu, saya membangun `Navbar` dan `Footer` agar navigasi antarhalaman dapat langsung diuji.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Astro`, `CSS Custom Properties`, `Google Fonts`, `VS Code`.

## Challenges and Solutions

- **Tantangan:** Menjaga rasio kontras warna teks pada latar belakang biru tua dan abu-abu lembut agar tetap nyaman dibaca dalam waktu lama.
- **Solusi:** Saya memverifikasi kombinasi warna latar dan teks serta menetapkan `#334155` untuk teks isi dan `#526277` untuk teks sekunder di atas permukaan terang.

## What I Learned

- CSS Custom Properties membuat konsistensi visual lebih mudah dijaga saat halaman bertambah.
- Struktur landmark HTML (`header`, `nav`, `main`, `footer`) penting bagi aksesibilitas dan pembaca layar.
- Pemilihan skala tipografi yang tegas membantu membedakan hierarki informasi tanpa dekorasi berlebih.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-04.svg" alt="Implementasi sistem token warna dan tipografi pada fondasi website." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 04: Implementasi sistem token warna dan tipografi pada fondasi website.</figcaption>
</figure>
