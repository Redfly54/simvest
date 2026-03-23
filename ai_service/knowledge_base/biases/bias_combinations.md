---
id: bias_combinations
type: analysis
tags: [combinations, patterns, multi-bias, danger-zones]
---

# Kombinasi Bias dan Pola Perilaku Berbahaya

## Mengapa Kombinasi Bias Lebih Berbahaya dari Bias Tunggal

Satu bias saja sudah merugikan. Dua bias yang saling memperkuat menciptakan siklus kerugian yang sulit dihentikan. Dokumen ini membantu mengidentifikasi pola kombinasi yang paling sering muncul dan paling merusak portofolio.

---

## Kombinasi 1: FOMO + Panic Sell (Paling Umum, Paling Merusak)

### Pola
```
Harga naik → FOMO buy di puncak
  → Harga koreksi → Panic sell di dasar
    → Rugi besar, modal berkurang
      → Harga naik lagi → FOMO buy lagi
```

### Indikator dalam Data Sesi
- fomo_buy_count ≥2 DAN panic_sell_count ≥2
- avg_reaction_time <45 detik untuk kedua jenis transaksi
- Final return negatif meski ada saham yang net positif di sesi

### Dampak Kalkulasi
Investor dengan pola ini secara konsisten "buy high, sell low" — kebalikan dari prinsip dasar investasi. Jika rata-rata mereka beli 15% di atas harga awal dan jual 12% di bawah harga beli, kerugian per siklus adalah ~25% dari modal yang diperdagangkan.

### Pesan untuk User
"Kamu menunjukkan pola FOMO + Panic yang merupakan kombinasi paling merugikan di pasar ritel. Kamu membeli saat semua orang sudah euforia (harga tinggi) dan menjual saat semua orang takut (harga rendah). Ini adalah kebalikan sempurna dari cara kerja investor sukses."

---

## Kombinasi 2: Overconfidence + Poor Diversification (Silent Killer)

### Pola
```
User yakin bisa prediksi satu saham
  → Taruh 70-90% di satu saham
    → Volatile, tapi tidak panik (yakin)
      → Kalau menang: konfirmasi overconfidence
      → Kalau kalah: rugi besar karena terlalu terkonsentrasi
```

### Indikator dalam Data Sesi
- total_trades >10 DAN ada posisi tunggal >70%
- Banyak flip di satu saham (beli-jual-beli di saham yang sama)
- Diversification score <0.3

### Kenapa Berbahaya
Tidak seperti FOMO+Panic yang langsung terasa sakit, kombinasi ini bisa "berhasil" dalam jangka pendek karena keberuntungan. Tapi secara statistik, konsentrasi tinggi di satu aset memiliki variance yang ekstrem — satu berita negatif bisa menghapus semua keuntungan.

### Pesan untuk User
"Kamu trading terlalu aktif dan terlalu terkonsentrasi. Ini kombinasi yang berbahaya — bukan karena kamu tidak cerdas, tapi karena strategi ini bergantung pada keberuntungan, bukan sistem. Diversifikasi bukan berarti tidak percaya pada saham pilihanmu, tapi melindungi diri dari hal yang tidak kamu ketahui."

---

## Kombinasi 3: Herd Mentality + Loss Aversion (Disposition Trap)

### Pola
```
User ikut berita/sentimen → Beli saat ramai
  → Saham turun → Tidak mau jual (tidak mau "realize" rugi)
    → Terus hold loser yang tidak ada prospek
      → Di saat yang sama, jual winner terlalu cepat (ambil profit kecil)
```

### Indikator dalam Data Sesi
- news_triggered_ratio >0.7
- Disposition effect terdeteksi (sell winner cepat, hold loser lama)
- held_through_drops tinggi TAPI bukan karena strategi — karena takut rugi

### Perbedaan Hold Strategis vs Hold Karena Takut
- **Hold strategis**: User yang hold meski turun karena yakin fundamental → positif
- **Hold karena takut**: User yang hold loser karena tidak mau "terima" kerugian → negatif

Cara membedakan: apakah user juga melakukan averaging down (beli lebih saat harga turun)? Jika iya, lebih mungkin strategis. Jika hanya diam, lebih mungkin karena takut.

### Pesan untuk User
"Kamu cenderung mengikuti berita tapi sulit melepas posisi yang rugi. Ini adalah kombinasi Herd Mentality dan Loss Aversion — kamu masuk karena dorongan eksternal, tapi keluar berdasarkan rasa sakit internal. Investor yang baik melakukan kebalikannya: masuk berdasarkan analisis, keluar berdasarkan plan."

---

## Kombinasi 4: Overtrading + FOMO (Hyperactive Trader)

### Pola
```
Setiap pergerakan harga → Aksi transaksi
  → Terlalu banyak transaksi → Biaya tinggi
    → Setiap berita positif → Langsung beli
      → Terlalu reaktif → Return buruk meski pasar bagus
```

### Indikator dalam Data Sesi
- total_trades >12 dalam 15 menit
- fomo_buy_count ≥2
- Rata-rata holding time per saham <2 menit
- Final return lebih buruk dari "buy and hold" salah satu saham saja

### Insight Kunci
Barber & Odean (2000) membuktikan bahwa investor yang paling aktif trading memiliki return 11.4% lebih rendah per tahun dari investor pasif. Overtrading + FOMO menciptakan ilusi produktivitas — terasa seperti bekerja keras, tapi justru merusak return.

---

## Kombinasi 5: Conservative Planner yang Terlalu Pasif (Under-Participation)

### Pola
```
User terlalu berhati-hati
  → Tidak beli apapun / hanya simpan kas
    → Miss semua peluang
      → Return mendekati 0 atau negatif kecil (karena tidak rugi besar)
```

### Indikator dalam Data Sesi
- total_trades <2
- Cash >80% sampai akhir sesi
- Tidak ada panic sell / FOMO (positif) tapi juga tidak ada partisipasi bermakna

### Catatan Penting
Ini bukan "tidak siap investasi" — ini adalah pola orang yang terlalu takut salah. Skor emotional discipline tinggi, tapi return rendah karena tidak berani berpartisipasi. Pesannya berbeda: bukan "perbaiki emosimu" tapi "bangun kepercayaan diri melalui riset."

---

## Tabel Ringkasan Pola Kombinasi

| Kombinasi | Indikator Kunci | Tingkat Bahaya | Pesan Utama |
|-----------|----------------|----------------|-------------|
| FOMO + Panic Sell | fomo≥2, panic≥2 | Sangat Tinggi | Buy high sell low, hentikan siklus ini |
| Overconfidence + No Diversification | trades>10, konsentrasi>70% | Tinggi | Luck bukan strategi |
| Herd + Loss Aversion | news_ratio>0.7, hold loser | Tinggi | Masuk dengan analisis, bukan sentimen |
| Overtrading + FOMO | trades>12, fomo≥2 | Sedang-Tinggi | Lebih banyak aksi ≠ lebih banyak profit |
| Terlalu Pasif | trades<2, kas>80% | Rendah | Bangun kepercayaan, mulai kecil |
