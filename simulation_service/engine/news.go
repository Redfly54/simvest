package engine

import (
	"fmt"
	"math/rand"
	"simvest/simulation/models"
)

type NewsTemplate struct {
	TitlePositive   string
	TitleNegative   string
	ContentPositive string
	ContentNegative string
	ImpactRange     [2]float64 // min, max impact %
}

var newsTemplates = map[string][]NewsTemplate{
	"Perbankan": {
		{
			TitlePositive:   "%s Catat Laba Bersih Tumbuh 45%% di Kuartal Ini",
			TitleNegative:   "%s Terindikasi Masalah NPL, OJK Turun Tangan",
			ContentPositive: "Kinerja solid didorong pertumbuhan kredit konsumer dan CASA yang kuat.",
			ContentNegative: "Rasio kredit bermasalah naik ke 4.2%%, melampaui ambang batas aman.",
			ImpactRange:     [2]float64{15, 28},
		},
	},
	"Teknologi": {
		{
			TitlePositive:   "%s Raih Kontrak Pemerintah Senilai Rp5 Triliun",
			TitleNegative:   "%s Digugat Paten oleh Perusahaan Asing",
			ContentPositive: "Kontrak pengembangan sistem digital nasional akan berlangsung 3 tahun.",
			ContentNegative: "Gugatan bernilai $200 juta membuat investor khawatir atas masa depan produk utama.",
			ImpactRange:     [2]float64{20, 40},
		},
		{
			TitlePositive:   "%s Luncurkan Produk AI, Saham Langsung Meroket",
			TitleNegative:   "%s Data Breach Besar, 10 Juta Data User Bocor",
			ContentPositive: "Produk AI generatif mendapat sambutan luar biasa, pre-order melampaui ekspektasi.",
			ContentNegative: "Kebocoran data terbesar dalam sejarah perusahaan memicu investigasi Kominfo.",
			ImpactRange:     [2]float64{25, 45},
		},
	},
	"Kesehatan": {
		{
			TitlePositive:   "%s Temukan Vaksin Baru, Disetujui WHO",
			TitleNegative:   "%s Produk Unggulan Ditarik dari Pasar karena Efek Samping",
			ContentPositive: "Vaksin dengue generasi ketiga mendapat fast-track approval dari WHO.",
			ContentNegative: "BPOM memerintahkan penarikan setelah ditemukan kontaminasi dalam produksi.",
			ImpactRange:     [2]float64{22, 38},
		},
	},
	"Energi": {
		{
			TitlePositive:   "%s Temukan Cadangan Migas Baru di Blok Kalimantan",
			TitleNegative:   "%s Terkena Sanksi Lingkungan, Operasi Dihentikan Sementara",
			ContentPositive: "Potensi cadangan diestimasi 500 juta barel, terbesar dalam dekade ini.",
			ContentNegative: "Pencemaran sungai akibat kebocoran pipa memicu sanksi KLHK.",
			ImpactRange:     [2]float64{18, 32},
		},
	},
	"Pertanian": {
		{
			TitlePositive:   "%s Ekspansi ke Vietnam, Buka Pasar ASEAN",
			TitleNegative:   "%s Gagal Panen Akibat El Nino, Proyeksi Laba Turun",
			ContentPositive: "Ekspansi regional diperkirakan menambah 30%% revenue dalam 2 tahun.",
			ContentNegative: "Gagal panen di 3 provinsi utama memukul produksi hingga 40%%.",
			ImpactRange:     [2]float64{12, 22},
		},
	},
	"Ritel": {
		{
			TitlePositive:   "%s Kerjasama dengan Tokopedia, Target 1 Juta Pelanggan Baru",
			TitleNegative:   "%s Kehilangan Lisensi Impor, Stok Barang Menipis",
			ContentPositive: "Integrasi platform digital akan memperkuat omnichannel experience.",
			ContentNegative: "Regulasi baru impor langsung memotong margin dan stok produk premium.",
			ImpactRange:     [2]float64{10, 20},
		},
	},
	"Properti": {
		{
			TitlePositive:   "%s Menang Tender Proyek IKN Rp8 Triliun",
			TitleNegative:   "%s Proyek Mangkrak Digugat Konsumen Secara Massal",
			ContentPositive: "Proyek kawasan komersial IKN menjadi katalis pertumbuhan 5 tahun ke depan.",
			ContentNegative: "Gugatan class action dari 2.000 konsumen atas keterlambatan serah terima.",
			ImpactRange:     [2]float64{15, 30},
		},
	},
}

func GenerateNewsEvents(companies []models.Company, scenario models.MarketScenario, durationSec int) []models.NewsEvent {
	events := make([]models.NewsEvent, 0)

	// Find speculative company — always gets the big news event
	var speculativeCompany *models.Company
	for i := range companies {
		if companies[i].Archetype == models.ArchetypeSpeculative {
			speculativeCompany = &companies[i]
			break
		}
	}

	// Event 1: Big positive news at minute 3-6 (trigger FOMO trap)
	event1TriggerSec := 180 + rand.Intn(180)
	if speculativeCompany != nil {
		templates := newsTemplates[speculativeCompany.Sector]
		if len(templates) > 0 {
			tmpl := templates[rand.Intn(len(templates))]
			impactPct := tmpl.ImpactRange[0] + rand.Float64()*(tmpl.ImpactRange[1]-tmpl.ImpactRange[0])

			events = append(events, models.NewsEvent{
				ID:         "news_1",
				TriggerSec: event1TriggerSec,
				Title:      fmt.Sprintf(tmpl.TitlePositive, speculativeCompany.Name),
				Content:    tmpl.ContentPositive,
				AffectedID: speculativeCompany.ID,
				ImpactPct:  impactPct,
				Sentiment:  "euphoric",
			})
		}
	}

	// Event 2: Negative news at minute 7-11 (trigger panic trap / test discipline)
	event2TriggerSec := 420 + rand.Intn(240)
	if speculativeCompany != nil {
		templates := newsTemplates[speculativeCompany.Sector]
		if len(templates) > 0 {
			tmpl := templates[rand.Intn(len(templates))]
			impactPct := -(tmpl.ImpactRange[0] + rand.Float64()*(tmpl.ImpactRange[1]-tmpl.ImpactRange[0]))

			// For BUBBLE_BURST, make it a massive crash
			if scenario == models.ScenarioBubbleBurst {
				impactPct = -(tmpl.ImpactRange[1] * 1.5)
			}

			events = append(events, models.NewsEvent{
				ID:         "news_2",
				TriggerSec: event2TriggerSec,
				Title:      fmt.Sprintf(tmpl.TitleNegative, speculativeCompany.Name),
				Content:    tmpl.ContentNegative,
				AffectedID: speculativeCompany.ID,
				ImpactPct:  impactPct,
				Sentiment:  "fearful",
			})
		}
	}

	// Optional Event 3: Stable company news (50% chance) — reward for calm investors
	if rand.Float64() > 0.5 {
		event3TriggerSec := 660 + rand.Intn(180)
		if event3TriggerSec < durationSec-60 {
			var stableCompany *models.Company
			for i := range companies {
				if companies[i].Archetype == models.ArchetypeStable {
					stableCompany = &companies[i]
					break
				}
			}
			if stableCompany != nil {
				templates := newsTemplates[stableCompany.Sector]
				if len(templates) > 0 {
					tmpl := templates[rand.Intn(len(templates))]
					events = append(events, models.NewsEvent{
						ID:         "news_3",
						TriggerSec: event3TriggerSec,
						Title:      fmt.Sprintf(tmpl.TitlePositive, stableCompany.Name),
						Content:    tmpl.ContentPositive,
						AffectedID: stableCompany.ID,
						ImpactPct:  8 + rand.Float64()*7, // smaller positive impact
						Sentiment:  "neutral",
					})
				}
			}
		}
	}

	return events
}
