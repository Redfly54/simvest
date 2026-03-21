export type StockArchetype = 'stable' | 'growth' | 'speculative' | 'dividend'
export type MarketScenario = 'BULL_STABLE' | 'BULL_VOLATILE' | 'BEAR_GRADUAL' | 'BEAR_CRASH' | 'SIDEWAYS_SWING' | 'BUBBLE_BURST' | 'RECOVERY'

export interface Company {
  id: string
  name: string
  ticker: string
  sector: string
  archetype: StockArchetype
  color: string
}

export interface NewsEvent {
  id: string
  trigger_sec: number
  title: string
  content: string
  affected_stock_id: string
  impact_pct: number
  sentiment: 'euphoric' | 'fearful' | 'neutral'
}

export interface Session {
  id: string
  market_scenario: MarketScenario
  companies: Company[]
  news_events: NewsEvent[]
  duration_sec: number
  initial_capital: number
}

export interface Portfolio {
  cash: number
  holdings: Record<string, number>
  value: number
}

export interface PriceUpdate {
  type: 'PRICE_UPDATE'
  tick: number
  prices: Record<string, number>
  remaining: number
  news_event?: NewsEvent
}

export interface DimensionScores {
  emotional_discipline: number
  risk_awareness: number
  analytical_thinking: number
  diversification: number
  decision_discipline: number
}

export interface CriticalMoment {
  timestamp_sec: number
  bias_type: string
  description: string
  impact: string
  better_approach: string
}

export interface Improvement {
  dimension: string
  advice: string
}

export interface AnalysisResult {
  profile: string
  readiness_score: number
  readiness_status: string
  dimension_scores: DimensionScores
  critical_moments: CriticalMoment[]
  narrative: string
  top_improvements: Improvement[]
  positive_behaviors: string[]
}
