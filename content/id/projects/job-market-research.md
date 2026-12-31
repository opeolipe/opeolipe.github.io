---
title: "Riset pasar kerja"
weight: 2
card: "Pipeline privat yang mengumpulkan dan menandai lowongan di bidang fraud, risk, dan security."
problem: "Lowongan tersebar di berbagai situs dan menuliskan persyaratan dengan cara berbeda, sehingga sulit dibandingkan."
my_role: "Saya menetapkan tujuan riset, memilih sumber data, merencanakan fitur pipeline, dan menentukan informasi yang dikumpulkan. Kodenya ditulis oleh AI."
how_it_works:
  - "Mengambil lowongan dari API penyedia lowongan, termasuk [Himalayas](https://himalayas.app), serta dari halaman karier perusahaan pilihan, dengan jadwal harian."
  - "Mengidentifikasi penyebutan keahlian, sertifikasi, dan lama pengalaman menggunakan pola teks."
  - "Menghapus duplikat dengan mencocokkan judul lowongan dan nama perusahaan, lalu menyimpan hasilnya sebagai file CSV."
  - "Menulis ringkasan harian dan laporan hari Senin ke log, serta mencatat permintaan yang gagal."
limits: "Disebut belum berarti disyaratkan. Pola teks bisa salah menandai, dan pencocokan judul dan perusahaan bisa menganggap lowongan yang berbeda sebagai satu. Sumbernya tidak mencakup seluruh pasar."
shows:
  - "Perancangan riset"
  - "Pemilihan sumber data"
  - "Perumusan kebutuhan data"
  - "Perencanaan pipeline"
snapshot_label: "Data per 30 Desember 2026"
snapshot: "382 lowongan unik dari 244 perusahaan, dikumpulkan 17-30 Desember 2026."
summary: ""
tags: []
repo_url: ""
screenshot: "jobs-mentions-id.webp"
screenshot_alt: "Grafik batang jumlah penyebutan di 382 lowongan unik yang dikumpulkan 17-30 Desember 2026. Python 90, SIEM 80, platform cloud 78, KYC/CDD 70, sertifikasi GIAC apa pun 61, SQL 58, CISSP 58, dan pemantauan transaksi 57. Disebut, belum tentu disyaratkan."
screenshot_caption: "Keahlian dan sertifikasi pilihan yang dilacak pipeline riset."
screenshot_size: "narrow"
---
