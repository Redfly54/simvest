package engine

import (
	"fmt"
	"math/rand"
	"simvest/simulation/models"
)

type CompanyIdentity struct {
	Names       []string
	Tickers     []string
	Sector      string
	Description string
	Colors      []string
}

// Pool of identities per sector
var identityPool = map[string][]CompanyIdentity{
	"banking": {
		{
			Names:   []string{"Bank Nusantara", "Bank Merdeka", "BankRakyat Prima"},
			Tickers: []string{"BNTR", "BMRD", "BRPT"},
			Sector:  "Perbankan",
		},
		{
			Names:   []string{"Mandiri Kredit", "Dana Sejahtera", "Kapital Utama"},
			Tickers: []string{"MNDK", "DNSJ", "KPUT"},
			Sector:  "Perbankan",
		},
	},
	"tech": {
		{
			Names:   []string{"CloudIndo", "NanoTech Indonesia", "DataSystems Corp"},
			Tickers: []string{"CLDI", "NTKI", "DTSC"},
			Sector:  "Teknologi",
		},
		{
			Names:   []string{"TechNusa", "DigitalPrima", "InnovateCorp"},
			Tickers: []string{"TCNS", "DGPR", "INVC"},
			Sector:  "Teknologi",
		},
	},
	"energy": {
		{
			Names:   []string{"GreenEnergy Indo", "SolarPrima", "EnergiNusa"},
			Tickers: []string{"GREN", "SLRP", "ENNS"},
			Sector:  "Energi",
		},
		{
			Names:   []string{"PetroDana", "MinyakNusantara", "GasPrima"},
			Tickers: []string{"PTDN", "MNTR", "GSPR"},
			Sector:  "Energi",
		},
	},
	"health": {
		{
			Names:   []string{"BioMed Farma", "HerbalCorp", "MedikaJaya"},
			Tickers: []string{"BMDF", "HBCR", "MDKJ"},
			Sector:  "Kesehatan",
		},
		{
			Names:   []string{"FarmaIndo", "SehatPrima", "MedisNusa"},
			Tickers: []string{"FRMI", "SHTP", "MDSN"},
			Sector:  "Kesehatan",
		},
	},
	"retail": {
		{
			Names:   []string{"RetailMart", "FashionGroup", "TokoNusantara"},
			Tickers: []string{"RTML", "FSNG", "TKNR"},
			Sector:  "Ritel",
		},
	},
	"property": {
		{
			Names:   []string{"UrbanRealty", "GriyaNusantara", "PropertiMaju"},
			Tickers: []string{"URBT", "GRYN", "PRMJ"},
			Sector:  "Properti",
		},
	},
	"agriculture": {
		{
			Names:   []string{"AgroSejati", "TaniMakmur", "PanganNusa"},
			Tickers: []string{"AGRS", "TNMK", "PGNN"},
			Sector:  "Pertanian",
		},
	},
}

var archetypeSectors = map[models.StockArchetype][]string{
	models.ArchetypeStable:      {"banking", "property"},
	models.ArchetypeGrowth:      {"tech", "energy"},
	models.ArchetypeSpeculative: {"tech", "health"},
	models.ArchetypeDividend:    {"agriculture", "retail"},
}

var colors = []string{"#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"}

func GenerateCompanies() []models.Company {
	companies := make([]models.Company, 0, 4)
	usedSectors := make(map[string]bool)
	archetypes := []models.StockArchetype{
		models.ArchetypeStable,
		models.ArchetypeGrowth,
		models.ArchetypeSpeculative,
		models.ArchetypeDividend,
	}

	for i, archetype := range archetypes {
		sectors := archetypeSectors[archetype]

		// Pick unused sector
		var sector string
		for _, s := range sectors {
			if !usedSectors[s] {
				sector = s
				break
			}
		}
		if sector == "" {
			sector = sectors[0]
		}
		usedSectors[sector] = true

		pool := identityPool[sector]
		identity := pool[rand.Intn(len(pool))]
		nameIdx := rand.Intn(len(identity.Names))

		companies = append(companies, models.Company{
			ID:        fmt.Sprintf("stock_%c", 'a'+i),
			Name:      identity.Names[nameIdx],
			Ticker:    identity.Tickers[nameIdx],
			Sector:    identity.Sector,
			Archetype: archetype,
			Color:     colors[i%len(colors)],
		})
	}

	// Shuffle so speculative is not always in same position
	rand.Shuffle(len(companies), func(i, j int) {
		companies[i], companies[j] = companies[j], companies[i]
	})

	return companies
}
