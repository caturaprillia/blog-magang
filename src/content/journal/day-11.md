---
title: "Introduction to System Testing"
description: "Mempelajari dasar pengujian sistem, penyusunan checklist fungsional, pengujian UI/UX, serta verifikasi lintas perangkat dan browser."
day: 11
date: "2026-12-11"
category: "System Testing"
thumbnail: "/images/journal/day-11.svg"
thumbnailAlt: "Dokumentasi Day 11 — Introduction to System Testing"
tags: ["testing", "qa", "checklist"]
tools: ["Testing Checklist", "Chrome DevTools", "Edge", "Firefox"]
featured: false
---

## Introduction / Overview

Pada hari kesebelas, saya mulai menyusun rencana pengujian sistem secara terstruktur. Pengujian dibagi menjadi tiga kelompok: fungsional, UI/UX, dan teknis.

## Daily Activities

- Menyusun daftar uji fungsional untuk seluruh halaman utama dan 16 halaman detail jurnal.
- Memeriksa fungsi navigasi Previous Day dan Next Day di bagian bawah setiap artikel.
- Menguji tampilan pada lebar layar 320px (mobile), 768px (tablet), dan 1280px (desktop).
- Mencatat temuan kecil terkait jarak antar-elemen dan keterbacaan teks.

## Development Process

Pengujian dilakukan secara berurutan mengikuti alur pengguna nyata: masuk dari Homepage, membuka About Me, menelusuri Daily Journal, memilih filter kategori, membaca detail artikel, lalu berpindah ke What I Learned dan Reflection.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `Testing Checklist`, `Chrome DevTools`, `Edge`, `Firefox`.

## Challenges and Solutions

- **Tantangan:** Menguji 16 halaman secara manual berisiko melewatkan tautan rusak atau metadata yang terlewat.
- **Solusi:** Selain pemeriksaan manual di browser, saya menjalankan `astro build` untuk memverifikasi seluruh rute statis dan memeriksa hasil folder `dist/` secara otomatis.

## What I Learned

- Checklist pengujian tertulis membuat proses QA lebih konsisten dan dapat diulang.
- Pengujian harus mencakup skenario batas, seperti artikel pertama (tanpa Previous) dan artikel terakhir (tanpa Next).
- Uji lintas ukuran layar sering mengungkap detail yang tidak terlihat di monitor desktop.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-11.svg" alt="Penyusunan checklist pengujian fungsional, UI/UX, dan teknis." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 11: Penyusunan checklist pengujian fungsional, UI/UX, dan teknis.</figcaption>
</figure>
