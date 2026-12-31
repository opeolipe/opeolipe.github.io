---
title: "Riset pasar kerja"
weight: 2
card: "Pipeline pribadi untuk mengumpulkan dan mengategorikan lowongan di bidang fraud, risk, dan security."
problem: "Lowongan kerja tersebar di berbagai situs, dengan format dan penulisan persyaratan yang berbeda-beda, sehingga sulit dibandingkan."
my_role: "Saya menetapkan tujuan riset, memilih sumber data, merencanakan fitur pipeline, dan menentukan informasi yang perlu dikumpulkan. Kode pipeline ditulis oleh AI."
how_it_works:
  - "Mengambil data lowongan melalui API penyedia lowongan, termasuk [Himalayas](https://himalayas.app), serta dari halaman karier perusahaan pilihan. Pengambilan data dijadwalkan setiap hari."
  - "Mengidentifikasi penyebutan keahlian, sertifikasi, dan lama pengalaman menggunakan pola teks."
  - "Menghapus data duplikat dengan mencocokkan judul lowongan dan nama perusahaan, lalu menyimpan hasilnya dalam file CSV."
  - "Mencatat ringkasan harian, laporan setiap Senin, dan permintaan yang gagal dalam log."
limits: "Kemunculan suatu keahlian dalam lowongan tidak selalu berarti keahlian tersebut menjadi persyaratan. Pola teks bisa salah mengidentifikasi informasi. Pencocokan judul dan nama perusahaan juga bisa menggabungkan lowongan yang sebenarnya berbeda. Sumber data yang digunakan belum mencakup seluruh pasar."
shows:
  - "Perancangan riset"
  - "Pemilihan sumber data"
  - "Perumusan kebutuhan data"
  - "Perencanaan pipeline"
snapshot_label: "Data per 30 Desember 2026"
snapshot: "382 lowongan unik dari 244 perusahaan, dikumpulkan pada 17-30 Desember 2026."
summary: ""
tags: []
repo_url: ""
screenshot: "jobs-mentions-id.webp"
screenshot_alt: "Grafik batang jumlah lowongan yang menyebut tiap keahlian atau sertifikasi, dari 382 lowongan unik yang dikumpulkan pada 17-30 Desember 2026. Python 90, SIEM 80, platform cloud 78, KYC/CDD 70, sertifikasi GIAC (jenis apa pun) 61, SQL 58, CISSP 58, dan pemantauan transaksi 57. Disebutkan dalam lowongan tidak selalu berarti menjadi persyaratan."
screenshot_caption: "Keahlian dan sertifikasi pilihan yang dilacak oleh pipeline riset."
screenshot_size: "narrow"
---
