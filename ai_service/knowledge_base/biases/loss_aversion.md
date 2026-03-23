---
id: loss_aversion
type: bias
tags: [emotional, holding, prospect-theory, disposition-effect]
---

# Loss Aversion — Menghindari Kerugian Secara Berlebihan

## Definisi
Loss aversion adalah kecenderungan psikologis di mana rasa sakit dari kerugian dirasakan jauh lebih kuat dibanding kesenangan dari keuntungan yang setara. Dalam konteks investasi, ini menyebabkan investor terlalu lama menahan posisi merugi (berharap harga kembali ke harga beli) dan terlalu cepat menjual posisi untung (mengunci keuntungan kecil karena takut hilang).

## Landasan Teori
Kahneman & Tversky (1979) dalam Prospect Theory membuktikan bahwa utilitas kerugian sebesar X kira-kira dua kali lebih intens dibanding utilitas keuntungan sebesar X. Grafik nilai (value function) bersifat asimetris: curam untuk kerugian, landai untuk keuntungan.

## Disposition Effect — Ekspresi Paling Umum
Shefrin & Statman (1985) menamai konsekuensi langsung loss aversion sebagai "disposition effect": kecenderungan menjual pemenang terlalu cepat dan menahan pecundang terlalu lama. Ini adalah kebalikan dari strategi optimal "cut your losses, let your winners run."

Investor secara mental membuat "rekening mental" terpisah untuk setiap saham. Saham yang merugi terasa seperti "hutang" yang harus dilunasi dengan harga kembali ke break-even — bukan karena analisis fundamental, tetapi karena kebutuhan psikologis untuk tidak "mengakui kalah."

## Pola di Simulasi
- Menjual saham yang sudah naik 8-10% dengan cepat (mengunci keuntungan kecil)
- Tidak menjual saham yang sudah turun 15-20% (menunggu balik modal)
- Portofolio akhir berisi banyak saham "merah" yang ditahan terlalu lama
- Keuntungan total lebih kecil dari yang seharusnya karena pemenang dipotong pendek

## Dampak Finansial
Studi pada 10.000 rekening brokerage (Odean, 1998) menunjukkan saham yang dijual investor outperform saham yang ditahan sebesar 3.4% per tahun. Artinya, investor secara konsisten menjual saham yang salah.

## Cara Mengatasi
1. **Lupakan harga beli**: Harga beli Anda tidak relevan bagi pasar. Harga saat ini adalah satu-satunya yang penting untuk keputusan hold/sell
2. **Evaluasi berdasarkan prospek**: "Apakah prospek perusahaan ini masih baik?" bukan "Kapan ini akan balik ke harga belinya?"
3. **Aturan simetri**: Jika Anda tidak akan membeli saham ini hari ini di harga ini, Anda mungkin tidak seharusnya memegangnya
4. **Pre-planned exit**: Tentukan dua titik keluar sebelum membeli — stop-loss (misal -15%) dan take-profit (misal +25%)
5. **Reframing**: Kerugian yang direalisasi adalah biaya belajar dan modal yang bisa dipindahkan ke peluang lebih baik

## Mental Accounting Trap
Investor sering berkata "ruginya belum nyata kalau belum dijual." Ini adalah ilusi. Kerugian sudah terjadi saat harga turun — menjual hanya mengubah kerugian dari "unrealized" ke "realized." Menahan saham merugi karena alasan psikologis ini (bukan fundamental) adalah kesalahan fatal.

## Indikator Kuantitatif dalam Data Sesi

Gunakan data berikut untuk mengidentifikasi loss aversion:

| Signal | Threshold | Interpretasi |
|--------|-----------|--------------|
| Ratio hold_time loser vs winner | >2x | Jelas menahan yang rugi lebih lama |
| Sell winner saat naik <10% | >50% transaksi jual | Ambil profit terlalu cepat |
| Posisi merah di akhir sesi | >60% holdings | Tidak mau cut loss |
| Avg holding time saham minus | >5 menit | Terlalu lama menahan kerugian |

## Cara AI Menyebut Ini dalam Narasi

Contoh kalimat yang tepat dan spesifik:
- "Kamu menjual [TICKER] hanya 2 menit setelah naik 8%, tapi menahan [TICKER2] selama 9 menit meski sudah merah 20%. Ini adalah disposition effect klasik."
- "Dari [N] transaksi jual kamu, [X] dilakukan saat posisi untung kecil (<10%), sementara posisi merugi kamu tahan sampai akhir sesi."
- "Portofolio akhirmu berisi [N] posisi merah yang tidak dijual — bukan karena strategi, tapi karena secara psikologis sulit menerima kerugian."
