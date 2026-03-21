package engine

import (
	"math"
	"math/rand"
	"simvest/simulation/models"
)

type PriceEngine struct {
	scenario   ScenarioConfig
	companies  []models.Company
	newsEvents []models.NewsEvent
	prices     map[string]float64
	basePrice  float64
}

func NewPriceEngine(scenario ScenarioConfig, companies []models.Company, newsEvents []models.NewsEvent) *PriceEngine {
	basePrice := 1000.0
	prices := make(map[string]float64)
	for _, c := range companies {
		// Each stock starts at slightly different price for realism
		prices[c.ID] = basePrice * (0.8 + rand.Float64()*0.4)
	}

	return &PriceEngine{
		scenario:   scenario,
		companies:  companies,
		newsEvents: newsEvents,
		prices:     prices,
		basePrice:  basePrice,
	}
}

func (pe *PriceEngine) GetPricesAtTick(tickSec int) map[string]float64 {
	result := make(map[string]float64)

	for _, company := range pe.companies {
		modifier := pe.scenario.ArchetypeModifiers[company.Archetype]

		// Base trend component
		trend := pe.scenario.BaseTrend * modifier.TrendMultiplier

		// Scenario-specific phase adjustments
		trend = pe.applyScenarioPhase(trend, tickSec, pe.scenario.Scenario)

		// Random walk (Brownian motion)
		noise := (rand.NormFloat64() * 0.008 * modifier.VolatilityMultiplier * pe.scenario.Volatility)

		// News event impact
		newsImpact := pe.getNewsImpact(company.ID, tickSec, modifier.NewsReactivity)

		// Cumulative price calculation
		// P(t) = P(0) * exp(sum of all daily returns)
		priceMultiplier := math.Exp(trend + noise + newsImpact)
		pe.prices[company.ID] *= priceMultiplier

		// Floor price to avoid negative/zero
		if pe.prices[company.ID] < 100 {
			pe.prices[company.ID] = 100
		}

		result[company.ID] = math.Round(pe.prices[company.ID]*100) / 100
	}

	return result
}

func (pe *PriceEngine) applyScenarioPhase(baseTrend float64, tickSec int, scenario models.MarketScenario) float64 {
	progress := float64(tickSec) / 900.0 // 0-1 over 15 minutes

	switch scenario {
	case models.ScenarioBubbleBurst:
		if progress < 0.5 {
			return baseTrend * 1.5 // strong bull in first half
		}
		return -baseTrend * 3.0 // crash in second half

	case models.ScenarioRecovery:
		if progress < 0.4 {
			return -math.Abs(baseTrend) * 1.5 // initial decline
		}
		return math.Abs(baseTrend) * 2.0 // then recovery

	case models.ScenarioBearCrash:
		if progress > 0.3 && progress < 0.5 {
			return baseTrend * 4.0 // sudden crash in middle
		}
		return baseTrend
	}

	return baseTrend
}

func (pe *PriceEngine) getNewsImpact(stockID string, tickSec int, reactivity float64) float64 {
	totalImpact := 0.0

	for _, news := range pe.newsEvents {
		if news.AffectedID != stockID {
			continue
		}

		timeDiff := tickSec - news.TriggerSec
		if timeDiff < 0 || timeDiff > 120 { // impact window: 0-120 seconds after news
			continue
		}

		// Impact decays exponentially after the news
		decayFactor := math.Exp(-float64(timeDiff) / 30.0)
		baseImpact := (news.ImpactPct / 100.0) * reactivity * decayFactor * 0.1
		totalImpact += baseImpact
	}

	return totalImpact
}

func (pe *PriceEngine) GetCurrentPrices() map[string]float64 {
	result := make(map[string]float64)
	for k, v := range pe.prices {
		result[k] = v
	}
	return result
}
