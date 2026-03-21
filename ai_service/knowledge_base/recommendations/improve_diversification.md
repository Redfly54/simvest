---
id: improve_diversification
type: recommendation
tags: [diversification, risk-management, portfolio, allocation]
---

# Meningkatkan Diversifikasi Portofolio

## Apa itu Diversifikasi yang Sesungguhnya
Diversifikasi bukan sekadar "beli banyak saham." Diversifikasi yang efektif adalah penyebaran modal ke aset-aset yang korelasinya rendah satu sama lain — sehingga ketika satu turun, yang lain tidak ikut turun dengan proporsi yang sama.

Diversifikasi portofolio yang hanya berisi 5 saham bank adalah diversifikasi yang buruk, karena semua bergerak bersama saat sektor perbankan ditekan. Diversifikasi yang baik menyebar antar sektor, antar archetype saham, dan idealnya antar kelas aset.

## Prinsip Dasar: Modern Portfolio Theory
Harry Markowitz (1952) membuktikan secara matematis bahwa portofolio yang terdiversifikasi dengan baik menghasilkan return yang lebih baik per unit risiko dibanding saham individual, bahkan jika masing-masing saham memiliki kualitas yang sama.

Kuncinya: **risiko portofolio < rata-rata risiko komponen individual** ketika korelasinya tidak sempurna.

## Panduan Alokasi Berdasarkan Archetype Saham

### Untuk Pemula (Modal < Rp50 juta)
- 40% Saham Dividen/Blue Chip (stabil, likuid, volatilitas rendah)
- 30% Saham Growth (pertumbuhan jangka menengah)
- 20% Saham Campuran (sektor berbeda dari yang di atas)
- 10% Kas/Reksa Dana Pasar Uang (likuiditas darurat)

### Untuk Investor Menengah (Modal Rp50-500 juta)
- 35% Saham Blue Chip (LQ45, IDX30)
- 25% Saham Growth Mid-Cap
- 20% Saham Dividen (income generating)
- 10% Saham Spekulatif Terseleksi (high risk, high reward, tapi teranalisis)
- 10% Obligasi/Reksa Dana Pendapatan Tetap

## Aturan Diversifikasi dalam Simulasi SimVest

### Aturan Konsentrasi Maksimum
- **Tidak ada saham tunggal >25% portofolio** pada kondisi normal
- **Tidak ada saham tunggal >40% portofolio** bahkan di kondisi terbaik
- Jika suatu saham sudah naik hingga mewakili >30% portofolio karena kenaikan harga (bukan karena Anda menambah), pertimbangkan trimming (jual sebagian untuk rebalance)

### Diversifikasi Archetype
Idealnya portofolio SimVest memiliki posisi di minimal 3 dari 4 archetype:
- Stable (perbankan, properti) — anchor portofolio
- Growth (teknologi, energi) — engine return
- Speculative (teknologi high-beta) — optional, porsi kecil
- Dividend (pertanian, ritel) — income dan stabilitas

### Timing Diversifikasi
Jangan diversifikasi di satu waktu. Masuk ke posisi berbeda secara bertahap untuk menghindari risiko timing yang buruk di semua posisi sekaligus.

## Kesalahan Diversifikasi yang Umum

### Pseudo-Diversification
Membeli 10 saham bank berbeda bukan diversifikasi — semua berkorelasi tinggi. Ini disebut "diworsification" — ilusi diversifikasi tanpa manfaat riil.

### Over-Diversification
Memiliki terlalu banyak saham (>20 untuk portofolio kecil) justru membuat monitoring sulit, transaksi cost tinggi, dan return mendekati rata-rata pasar tanpa nilai tambah. Untuk pemula, 4-8 saham yang dipilih dengan baik sudah optimal.

### Mengabaikan Korelasi
Saat krisis sistemik (COVID, 2008), hampir semua saham turun bersamaan karena korelasi meningkat. Diversifikasi sejati membutuhkan kelas aset yang berbeda (obligasi, emas, properti) untuk hedging sempurna.

## Cara Praktis Mengecek Diversifikasi
Setelah setiap sesi simulasi, jawab:
1. Saham mana yang mewakili >30% portofolio? (jika ada, ini terlalu terkonsentrasi)
2. Berapa sektor yang berbeda diwakili dalam portofolio? (minimal 3)
3. Jika sektor teknologi mengalami crash 40%, berapa porsi portofolio yang terpengaruh? (idealnya <30%)
