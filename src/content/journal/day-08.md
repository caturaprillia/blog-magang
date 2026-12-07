---
title: "Website Customization"
description: "Melakukan kustomisasi tampilan website agar selaras dengan identitas brand INTERN.LOG, menyempurnakan ritme antar-section, dan menambah filter kategori."
day: 8
date: "2026-12-08"
category: "Frontend Development"
thumbnail: "/images/journal/day-08.svg"
thumbnailAlt: "Dokumentasi Day 08 — Website Customization"
tags: ["customization", "branding", "ui-ux"]
tools: ["CSS3", "Astro", "JavaScript", "Lucide Icons"]
featured: false
---

## Introduction / Overview

Hari kedelapan difokuskan pada kustomisasi visual dan interaksi agar website tidak terlihat seperti template generik. Setiap section ditata sesuai kebutuhan informasinya dengan warna Deep Navy sebagai jangkar visual.

## Daily Activities

- Menyempurnakan ritme tata letak homepage: hero asimetris, strip ringkasan horizontal, featured journal tidak seragam, dan daftar pembelajaran bernomor.
- Menambahkan fitur filter kategori interaktif pada halaman Daily Journal.
- Menata gaya tipografi artikel Markdown (`.prose`) untuk heading, daftar, blockquote, dan blok kode.
- Menyesuaikan efek hover halus pada kartu dan tombol tanpa animasi berlebihan.

## Development Process

Saya meninjau ulang seluruh halaman dari atas ke bawah untuk menghilangkan elemen dekoratif yang tidak memiliki fungsi informasi. Warna aksen Soft Blue dibatasi pada penanda aktif, badge kategori, dan indikator progres.

## Tools and Technologies

Perangkat dan teknologi utama yang digunakan pada hari ini: `CSS3`, `Astro`, `JavaScript`, `Lucide Icons`.

## Challenges and Solutions

- **Tantangan:** Saat filter kategori diterapkan di halaman Daily Journal, perubahan jumlah artikel tidak langsung terasa jelas oleh pengguna pembaca layar.
- **Solusi:** Saya menambahkan elemen status dengan atribut `aria-live="polite"` yang memperbarui jumlah artikel tampil setiap kali filter dipilih.

## What I Learned

- Variasi komposisi antar-section membuat halaman lebih mudah dipindai dibanding grid kartu yang berulang.
- Penggunaan warna aksen secara hemat membuat fokus visual pengguna lebih terarah.
- Interaksi JavaScript ringan (tanpa library tambahan) sudah cukup untuk kebutuhan filter statis.

## Documentation / Screenshots

<figure>
  <img src="/images/journal/day-08.svg" alt="Kustomisasi identitas visual Deep Navy dan fitur filter kategori jurnal." width="960" height="540" loading="lazy" />
  <figcaption>Gambar 08: Kustomisasi identitas visual Deep Navy dan fitur filter kategori jurnal.</figcaption>
</figure>
