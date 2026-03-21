package models

import "time"

type MarketScenario string

const (
	ScenarioBullStable    MarketScenario = "BULL_STABLE"
	ScenarioBullVolatile  MarketScenario = "BULL_VOLATILE"
	ScenarioBearGradual   MarketScenario = "BEAR_GRADUAL"
	ScenarioBearCrash     MarketScenario = "BEAR_CRASH"
	ScenarioSidewaysSwing MarketScenario = "SIDEWAYS_SWING"
	ScenarioBubbleBurst   MarketScenario = "BUBBLE_BURST"
	ScenarioRecovery      MarketScenario = "RECOVERY"
)

type StockArchetype string

const (
	ArchetypeStable      StockArchetype = "stable"
	ArchetypeGrowth      StockArchetype = "growth"
	ArchetypeSpeculative StockArchetype = "speculative"
	ArchetypeDividend    StockArchetype = "dividend"
)

type Company struct {
	ID          string         `json:"id"`
	Name        string         `json:"name"`
	Ticker      string         `json:"ticker"`
	Sector      string         `json:"sector"`
	Description string         `json:"description"`
	Archetype   StockArchetype `json:"archetype"`
	Color       string         `json:"color"`
}

type PricePoint struct {
	Timestamp int64   `json:"timestamp"`
	Price     float64 `json:"price"`
	Change    float64 `json:"change_pct"`
}

type NewsEvent struct {
	ID         string  `json:"id"`
	TriggerSec int     `json:"trigger_sec"`
	Title      string  `json:"title"`
	Content    string  `json:"content"`
	AffectedID string  `json:"affected_stock_id"`
	ImpactPct  float64 `json:"impact_pct"` // positive = good news
	Sentiment  string  `json:"sentiment"`  // euphoric, fearful, neutral
}

type Session struct {
	ID             string         `json:"id"`
	MarketScenario MarketScenario `json:"market_scenario"`
	Companies      []Company      `json:"companies"`
	NewsEvents     []NewsEvent    `json:"news_events"`
	DurationSec    int            `json:"duration_sec"`
	InitialCapital int            `json:"initial_capital"`
	CreatedAt      time.Time      `json:"created_at"`
}

type Portfolio struct {
	Cash     float64        `json:"cash"`
	Holdings map[string]int `json:"holdings"` // stock_id -> shares
	Value    float64        `json:"value"`
}

type TradeAction struct {
	SessionID    string `json:"session_id"`
	Action       string `json:"action"` // BUY, SELL
	StockID      string `json:"stock_id"`
	Quantity     int    `json:"quantity"`
	TimestampSec int    `json:"timestamp_sec"`
}

type EventLog struct {
	SessionID        string  `json:"session_id"`
	TimestampSec     int     `json:"timestamp_sec"`
	Action           string  `json:"action"`
	StockID          string  `json:"stock_id"`
	StockArchetype   string  `json:"stock_archetype"`
	PriceAtAction    float64 `json:"price_at_action"`
	Quantity         int     `json:"quantity"`
	PortfolioPct     float64 `json:"portfolio_pct"`
	PriceTrend       string  `json:"price_trend"`
	PriceChangePct   float64 `json:"price_change_pct"`
	RecentNewsEvent  bool    `json:"recent_news_event"`
	SecondsAfterNews *int    `json:"seconds_after_news,omitempty"`
	MarketSentiment  string  `json:"market_sentiment"`
}
