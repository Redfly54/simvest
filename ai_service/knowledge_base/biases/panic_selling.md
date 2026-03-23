---
id: panic_selling
type: bias
tags: [emotional, selling, fear, loss-aversion]
---

# Panic Selling — Menjual karena Panik

## Definisi
Panic selling adalah tindakan menjual aset secara tergesa-gesa saat harga turun tajam, didorong oleh rasa takut yang berlebihan akan kerugian lebih lanjut. Keputusan ini biasanya diambil pada momen terburuk — tepat di dasar atau dekat dasar harga — sehingga investor tidak hanya merugi dari penurunan, tetapi juga melewatkan pemulihan.

## Akar Psikologis
Panic selling adalah manifestasi langsung dari Loss Aversion (Kahneman & Tversky, 1979): rasa sakit kehilangan Rp1 juta terasa dua kali lebih kuat dibanding kesenangan mendapat Rp1 juta. Saat harga turun, amygdala (pusat respons ketakutan otak) mengaktifkan mode fight-or-flight. Dalam konteks investasi, "flight" berarti menjual.

Diperkuat oleh Availability Heuristic: berita negatif lebih mudah diingat dan terasa lebih nyata dibanding data historis yang menunjukkan pasar selalu pulih dari krisis.

## Pola di Simulasi
- Menjual dalam <90 detik setelah harga turun >10%
- Menjual setelah muncul berita negatif tanpa membaca konten berita dengan cermat
- Menjual seluruh posisi sekaligus (bukan partial sell)
- Menjual saham fundamental kuat hanya karena terpengaruh sentimen pasar negatif
- Tidak mempertimbangkan apakah penurunan bersifat sementara atau struktural

## Dampak Finansial
Data historis IHSG menunjukkan: investor yang panic sell saat crash 2008 (-50%) dan tidak kembali, kehilangan rally 2009-2013 yang memberikan return >200%. Rata-rata waktu pemulihan pasar saham dari crash besar adalah 18-24 bulan. Investor yang bertahan selalu lebih baik daripada yang panic sell.

## Tanda Peringatan
- Pikiran "lebih baik jual sekarang sebelum makin rugi"
- Tidak bisa tidur atau terus-menerus cek harga
- Ingin menjual hanya untuk "menghentikan rasa sakit"
- Mengabaikan analisis fundamental yang sebelumnya mendukung pembelian

## Cara Mengatasi
1. **Tentukan stop-loss sebelum sesi**: Misalnya "saya akan jual hanya jika turun >25% dari harga beli" — bukan saat emosi sedang tinggi
2. **Baca berita lengkap**: Apakah berita ini mengubah fundamental bisnis perusahaan? Atau hanya sentimen sesaat?
3. **Tanya pertanyaan kritis**: "Jika saya belum punya saham ini, apakah saya akan beli di harga sekarang?" Jika ya, tidak ada alasan menjual
4. **Ingat konteks**: Penurunan 10-15% dalam simulasi 15 menit setara dengan volatilitas normal mingguan di pasar nyata
5. **Partial position**: Jika benar-benar tidak tahan, jual sebagian kecil dulu — ini mengurangi tekanan emosional tanpa menghancurkan posisi

## Contoh Kasus Simulasi
Berita negatif muncul di menit ke-7. Harga saham spekulatif turun 18% dalam 60 detik. Investor panik dan menjual semua posisi di harga -18%. Di menit ke-11, harga pulih ke -5% dari harga sebelum berita. Investor kehilangan 13% yang tidak perlu hanya karena tidak bisa menahan emosi selama 4 menit.

## Indikator Kuantitatif dalam Data Sesi

| Signal | Threshold Ringan | Threshold Berat |
|--------|-----------------|-----------------|
| Waktu reaksi jual setelah drop | 60-90 detik | <30 detik |
| % portfolio dijual saat event | 30-60% | >60% sekaligus |
| Jumlah panic sell dalam sesi | 1 kali | ≥3 kali |
| Korelasi jual dengan news negatif | 50-70% | >80% |

## Penyesuaian berdasarkan Skenario

- **BEAR_CRASH**: 1 panic sell masih dapat dimaklumi — skenario sangat ekstrem
- **BUBBLE_BURST fase 2**: Panic sell sebagian wajar, tapi panic sell semua = masalah serius
- **BULL_STABLE**: Tidak ada excuse untuk panic sell — pasar kondusif, turun seharusnya dilihat sebagai peluang
- **SIDEWAYS_SWING**: Panic sell di sini menunjukkan belum bisa bedakan volatilitas normal vs tanda bahaya

## Kalimat Narasi yang Tepat untuk AI

- "Kamu menjual [N] lembar [TICKER] dalam [X] detik setelah harga turun [Y]%. Ini terlalu cepat untuk keputusan berbasis analisis."
- "Di menit [T], saat harga jatuh [Y]%, kamu melikuidasi [X]% portofolio. Harga kemudian pulih [Z]% dalam [W] menit."
- "Dari [N] kali harga turun signifikan, kamu menjual [M] kali — artinya [M/N × 100]% reaksimu terhadap penurunan adalah menjual."
