package engine

import (
	"math/rand"
	"simvest/simulation/models"
)

type ScenarioConfig struct {
	Scenario           models.MarketScenario
	BaseTrend          float64 // per-tick base direction (-1 to 1)
	Volatility         float64 // overall market volatility multiplier
	ArchetypeModifiers map[models.StockArchetype]ArchetypeModifier
}

type ArchetypeModifier struct {
	TrendMultiplier      float64
	VolatilityMultiplier float64
	NewsReactivity       float64 // how much it reacts to news (0-2)
}

var scenarios = map[models.MarketScenario]ScenarioConfig{
	models.ScenarioBullStable: {
		Scenario:   models.ScenarioBullStable,
		BaseTrend:  0.002,
		Volatility: 0.5,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {1.0, 0.3, 0.2},
			models.ArchetypeGrowth:      {1.5, 0.8, 0.6},
			models.ArchetypeSpeculative: {2.0, 1.5, 1.5},
			models.ArchetypeDividend:    {0.5, 0.2, 0.1},
		},
	},
	models.ScenarioBullVolatile: {
		Scenario:   models.ScenarioBullVolatile,
		BaseTrend:  0.0015,
		Volatility: 1.2,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {0.8, 0.5, 0.3},
			models.ArchetypeGrowth:      {1.8, 1.2, 0.8},
			models.ArchetypeSpeculative: {3.0, 2.5, 2.0},
			models.ArchetypeDividend:    {0.4, 0.2, 0.1},
		},
	},
	models.ScenarioBearGradual: {
		Scenario:   models.ScenarioBearGradual,
		BaseTrend:  -0.002,
		Volatility: 0.8,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {0.5, 0.4, 0.3},
			models.ArchetypeGrowth:      {1.2, 1.0, 0.7},
			models.ArchetypeSpeculative: {2.5, 2.0, 1.8},
			models.ArchetypeDividend:    {0.3, 0.2, 0.1},
		},
	},
	models.ScenarioBearCrash: {
		Scenario:   models.ScenarioBearCrash,
		BaseTrend:  -0.005,
		Volatility: 2.5,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {0.6, 0.8, 0.4},
			models.ArchetypeGrowth:      {1.5, 1.5, 1.0},
			models.ArchetypeSpeculative: {3.0, 3.0, 2.5},
			models.ArchetypeDividend:    {0.3, 0.3, 0.2},
		},
	},
	models.ScenarioSidewaysSwing: {
		Scenario:   models.ScenarioSidewaysSwing,
		BaseTrend:  0.0,
		Volatility: 1.5,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {0.5, 0.5, 0.3},
			models.ArchetypeGrowth:      {1.0, 1.2, 0.8},
			models.ArchetypeSpeculative: {1.5, 2.5, 2.0},
			models.ArchetypeDividend:    {0.3, 0.2, 0.1},
		},
	},
	models.ScenarioBubbleBurst: {
		Scenario:   models.ScenarioBubbleBurst,
		BaseTrend:  0.004, // starts bullish, then reverses via news
		Volatility: 1.0,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {0.5, 0.4, 0.2},
			models.ArchetypeGrowth:      {1.5, 1.0, 0.8},
			models.ArchetypeSpeculative: {4.0, 2.0, 2.5}, // huge rise then crash
			models.ArchetypeDividend:    {0.3, 0.2, 0.1},
		},
	},
	models.ScenarioRecovery: {
		Scenario:   models.ScenarioRecovery,
		BaseTrend:  -0.003, // starts negative, then recovery
		Volatility: 1.2,
		ArchetypeModifiers: map[models.StockArchetype]ArchetypeModifier{
			models.ArchetypeStable:      {0.6, 0.5, 0.3},
			models.ArchetypeGrowth:      {2.0, 1.5, 1.2},
			models.ArchetypeSpeculative: {3.0, 2.5, 2.0},
			models.ArchetypeDividend:    {0.3, 0.2, 0.1},
		},
	},
}

func RandomScenario() ScenarioConfig {
	keys := make([]models.MarketScenario, 0, len(scenarios))
	for k := range scenarios {
		keys = append(keys, k)
	}
	return scenarios[keys[rand.Intn(len(keys))]]
}

func GetScenario(scenario models.MarketScenario) ScenarioConfig {
	if cfg, ok := scenarios[scenario]; ok {
		return cfg
	}
	return RandomScenario()
}
