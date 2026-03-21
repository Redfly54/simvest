from pydantic import BaseModel
from typing import Optional

class TradeContext(BaseModel):
    price_trend: str  # rising, falling, stable
    price_change_pct: float  # % change in last 10 seconds
    recent_news_event: bool
    seconds_after_news: Optional[int] = None
    market_sentiment: str  # euphoric, fearful, neutral

class Trade(BaseModel):
    timestamp_sec: int
    action: str  # BUY, SELL
    stock_id: str
    stock_archetype: str  # stable, growth, speculative, dividend
    price_at_action: float
    quantity: int
    portfolio_percentage: float
    context: TradeContext

class AllocationSnapshot(BaseModel):
    timestamp_sec: int
    allocations: dict[str, float]  # stock_id -> percentage

class SessionData(BaseModel):
    session_id: str
    market_scenario: str
    duration_seconds: int
    initial_capital: int
    final_portfolio_value: float
    trades: list[Trade]
    allocation_snapshots: list[AllocationSnapshot]

class BehavioralSignals(BaseModel):
    total_trades: int
    panic_sell_count: int
    fomo_buy_count: int
    disposition_effect_count: int
    avg_reaction_time_sec: float
    news_triggered_ratio: float
    diversification_score: float  # 0-1
    held_through_drops: int
    overtrading_score: float  # 0-1
    final_return_pct: float
    weak_dimensions: list[str]

def compute_behavioral_signals(session: SessionData) -> BehavioralSignals:
    trades = session.trades

    # Panic sell: sold within 90s of price dropping >10%
    panic_sells = [
        t for t in trades
        if t.action == "SELL"
        and t.context.price_change_pct < -10
        and t.context.price_trend == "falling"
    ]

    # FOMO buy: bought within 60s of news when price already up >15%
    fomo_buys = [
        t for t in trades
        if t.action == "BUY"
        and t.context.recent_news_event
        and t.context.seconds_after_news is not None
        and t.context.seconds_after_news < 60
        and t.context.price_change_pct > 15
    ]

    # Disposition effect: sold winners fast, held losers
    sold_winners = [t for t in trades if t.action == "SELL" and t.context.price_change_pct > 5]

    # News triggered trades ratio
    news_trades = [t for t in trades if t.context.recent_news_event]
    news_ratio = len(news_trades) / len(trades) if trades else 0

    # Avg reaction time after news
    news_reaction_times = [
        t.context.seconds_after_news
        for t in trades
        if t.context.recent_news_event and t.context.seconds_after_news
    ]
    avg_reaction = sum(news_reaction_times) / len(news_reaction_times) if news_reaction_times else 0

    # Diversification: check if any snapshot has >70% in one stock
    poor_diversification_count = 0
    for snapshot in session.allocation_snapshots:
        max_alloc = max(snapshot.allocations.values()) if snapshot.allocations else 0
        if max_alloc > 70:
            poor_diversification_count += 1
    diversification_score = 1 - (poor_diversification_count / len(session.allocation_snapshots)) if session.allocation_snapshots else 0.5

    # Overtrading score
    expected_trades = 4  # reasonable for 15 min session
    overtrading_score = min(1.0, len(trades) / (expected_trades * 3))

    # Held through drops: buys that stayed through a drop without selling
    held_through = max(0, len([t for t in trades if t.action == "BUY"]) - len(panic_sells))

    # Final return
    final_return = ((session.final_portfolio_value - session.initial_capital) / session.initial_capital) * 100

    # Identify weak dimensions
    weak_dimensions = []
    if len(panic_sells) >= 2: weak_dimensions.append("panic_selling")
    if len(fomo_buys) >= 2: weak_dimensions.append("fomo")
    if overtrading_score > 0.6: weak_dimensions.append("overconfidence")
    if diversification_score < 0.4: weak_dimensions.append("diversification")
    if news_ratio > 0.7: weak_dimensions.append("herd_mentality")
    if len(sold_winners) > len(panic_sells): weak_dimensions.append("loss_aversion")

    return BehavioralSignals(
        total_trades=len(trades),
        panic_sell_count=len(panic_sells),
        fomo_buy_count=len(fomo_buys),
        disposition_effect_count=len(sold_winners),
        avg_reaction_time_sec=avg_reaction,
        news_triggered_ratio=news_ratio,
        diversification_score=diversification_score,
        held_through_drops=held_through,
        overtrading_score=overtrading_score,
        final_return_pct=final_return,
        weak_dimensions=weak_dimensions
    )
