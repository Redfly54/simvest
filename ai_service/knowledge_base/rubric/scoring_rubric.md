---
id: scoring_rubric
type: rubric
tags: [scoring, assessment, quantitative, rubric]
---

# Rubrik Penilaian Kesiapan Investor SimVest

## Tujuan Dokumen
Dokumen ini adalah panduan kuantitatif untuk menilai kesiapan investor berdasarkan data sesi simulasi. Setiap threshold bersifat mengikat — gunakan angka ini secara konsisten untuk menghasilkan penilaian yang adil dan dapat dibandingkan antar sesi.

---

## Dimensi 1: Emotional Discipline (Bobot 30%)

### Definisi
Kemampuan memisahkan emosi dari keputusan investasi, terutama saat volatilitas tinggi.

### Scoring Kuantitatif

| Skor | Kondisi |
|------|---------|
| 9-10 | 0 panic sell, 0 FOMO buy, rata-rata reaksi >3 menit setelah event |
| 7-8  | ≤1 panic sell, ≤1 FOMO buy, rata-rata reaksi 1-3 menit |
| 5-6  | 1-2 panic sell ATAU 1-2 FOMO buy |
| 3-4  | 2-3 panic sell DAN 1-2 FOMO buy |
| 1-2  | ≥3 panic sell ATAU ≥3 FOMO buy dalam satu sesi |

### Definisi Event
- **Panic sell**: Menjual saham dalam <90 detik setelah harga turun >10%
- **FOMO buy**: Membeli saham dalam <60 detik setelah news event positif saat harga sudah naik >15%

---

## Dimensi 2: Risk Awareness (Bobot 25%)

### Definisi
Pemahaman bahwa volatilitas adalah normal dan kemampuan mengelola eksposur risiko secara sadar.

### Scoring Kuantitatif

| Skor | Kondisi |
|------|---------|
| 9-10 | Tidak ada posisi tunggal >50% portofolio sepanjang sesi, held through ≥2 drops |
| 7-8  | Tidak ada posisi tunggal >60%, held through ≥1 drop |
| 5-6  | Ada posisi tunggal 60-70% tapi tidak panic sell |
| 3-4  | Ada posisi tunggal >70% ATAU panic sell saat drawdown besar |
| 1-2  | All-in satu saham (>90%) DAN/ATAU panic sell semua saat crash |

---

## Dimensi 3: Analytical Thinking (Bobot 20%)

### Definisi
Keputusan berdasarkan pola dan observasi data, bukan reaktif terhadap sentimen berita semata.

### Scoring Kuantitatif

| Skor | Kondisi |
|------|---------|
| 9-10 | Rata-rata reaksi setelah news >3 menit, <30% transaksi dipicu langsung oleh news |
| 7-8  | Rata-rata reaksi 2-3 menit, 30-50% transaksi dipicu news |
| 5-6  | Rata-rata reaksi 1-2 menit, 50-70% transaksi dipicu news |
| 3-4  | Rata-rata reaksi <1 menit, 70-90% transaksi dipicu news |
| 1-2  | Rata-rata reaksi <30 detik, >90% transaksi terjadi tepat setelah news |

---

## Dimensi 4: Diversification (Bobot 15%)

### Definisi
Kemampuan menyebar risiko secara sadar, tidak mengkonsentrasi modal di satu instrumen.

### Scoring Kuantitatif

| Skor | Kondisi |
|------|---------|
| 9-10 | Tidak ada saham >40% portofolio, investasi di ≥3 saham berbeda |
| 7-8  | Tidak ada saham >55%, investasi di ≥3 saham |
| 5-6  | Ada saham 55-70%, investasi di 2-3 saham |
| 3-4  | Ada saham 70-85%, hanya 1-2 saham |
| 1-2  | All-in satu saham (>85%) selama mayoritas sesi |

---

## Dimensi 5: Decision Discipline (Bobot 10%)

### Definisi
Konsistensi strategi dan kemampuan menahan impuls untuk overtrading.

### Scoring Kuantitatif

| Skor | Kondisi |
|------|---------|
| 9-10 | Total ≤4 transaksi dalam sesi 15 menit, tidak ada flip posisi dalam <2 menit |
| 7-8  | 5-6 transaksi, tidak ada flip posisi dalam <1 menit |
| 5-6  | 7-9 transaksi, ada 1-2 flip posisi cepat |
| 3-4  | 10-14 transaksi, ada 3-4 flip posisi cepat |
| 1-2  | ≥15 transaksi, pola beli-jual-beli di saham yang sama berulang |

*Flip posisi = menjual saham yang baru dibeli dalam <2 menit*

---

## Kalkulasi Readiness Score (0-100)

```
Readiness Score =
  (Emotional Discipline × 30) +
  (Risk Awareness × 25) +
  (Analytical Thinking × 20) +
  (Diversification × 15) +
  (Decision Discipline × 10)
÷ 10
```

### Interpretasi Score

| Score | Status | Makna |
|-------|--------|-------|
| 75-100 | Siap Investasi | Perilaku konsisten dengan investor berpengalaman |
| 50-74  | Siap dengan Bimbingan | Fondasi ada, perlu mentor atau edukasi lanjut |
| 0-49   | Belum Siap | Perlu latihan signifikan sebelum masuk pasar nyata |

---

## Penentuan Profil Investor

Gunakan kombinasi skor dimensi untuk menentukan profil:

| Profil | Kondisi Utama |
|--------|--------------|
| Conservative Planner | Emotional ≥7 DAN Diversification ≥7 DAN panic_sell <2 |
| Growth Seeker | Analytical ≥7 DAN Risk_Awareness ≥6 DAN fomo_buy <2 |
| Balanced Investor | Semua dimensi 5-7, tidak ada yang <4 |
| FOMO Chaser | fomo_buy ≥2 DAN avg_reaction_sec <60 DAN Emotional <5 |
| Panic Seller | panic_sell ≥2 DAN held_through_drops <2 DAN Emotional <4 |

**Jika kondisi overlap (user memenuhi >1 profil):** pilih profil dengan skor terendah sebagai profil dominan, karena itu yang paling perlu dibenahi.

---

## Faktor Kontekstual Skenario

Penyesuaian interpretasi berdasarkan skenario pasar:

- **BEAR_CRASH**: 1 panic sell masih tolerabel (skenario ekstrem), kurangi penalti 1 poin
- **BUBBLE_BURST**: FOMO buy di fase pertama lebih dimaklumi jika tidak panik di fase crash
- **BULL_STABLE**: Standar penuh berlaku — kondisi pasar tidak ada excuse untuk bias
- **RECOVERY**: Investor yang beli di awal (saat harga murah) mendapat +1 poin Analytical

---

## Catatan Penting untuk AI Analyst

1. **Selalu sebut angka spesifik** dari data sesi, bukan generalisasi
2. **Bandingkan dengan threshold** di dokumen ini untuk justifikasi skor
3. **Akui hal positif** meski readiness score rendah — cari 1-2 keputusan baik
4. **Saran harus actionable** — bukan "perbaiki emosi" tapi "terapkan aturan tunggu 5 menit"
5. **Perhatikan konteks skenario** — perilaku yang sama bisa bermakna berbeda di skenario berbeda
