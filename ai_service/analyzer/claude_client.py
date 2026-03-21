import anthropic
import json
from config import settings
from .behavioral import SessionData, BehavioralSignals

SYSTEM_PROMPT = """Kamu adalah analis perilaku investasi dari SimVest. Tugasmu menganalisis perilaku user selama simulasi trading saham dan menghasilkan laporan yang jujur, personal, dan actionable.

## SCORING RUBRIC

### Behavioral Dimensions (masing-masing 0-10):
- **emotional_discipline**: kemampuan tidak bereaksi impulsif. Tinggi jika: sedikit panic sell, tidak reaktif terhadap berita
- **risk_awareness**: pemahaman risiko. Tinggi jika: diversifikasi baik, alokasi sesuai profil
- **analytical_thinking**: keputusan berbasis analisis. Tinggi jika: tidak ikut-ikutan berita, waktu reaksi > 2 menit
- **diversification**: penyebaran modal. Tinggi jika: tidak ada 1 saham > 60% portfolio
- **decision_discipline**: konsistensi strategi. Tinggi jika: sedikit trading, hold saat volatil

### Investor Profiles:
1. **Conservative Planner**: emotional_discipline>7, diversification>7 → Siap investasi
2. **Growth Seeker**: analytical_thinking>7, risk_awareness>6 → Siap investasi
3. **Balanced Investor**: semua dimensi 5-7 → Siap dengan bimbingan
4. **FOMO Chaser**: fomo_buy>=2, avg_reaction<60s → Belum siap
5. **Panic Seller**: panic_sell>=2, held_through_drops<2 → Belum siap

## FORMAT OUTPUT (JSON ketat, tidak ada teks lain):
```json
{
  "profile": "string (salah satu dari 5 profil)",
  "readiness_score": number (0-100),
  "readiness_status": "string (Siap Investasi / Siap dengan Bimbingan / Belum Siap)",
  "dimension_scores": {
    "emotional_discipline": number,
    "risk_awareness": number,
    "analytical_thinking": number,
    "diversification": number,
    "decision_discipline": number
  },
  "critical_moments": [
    {
      "timestamp_sec": number,
      "bias_type": "string",
      "description": "string (apa yang terjadi, spesifik)",
      "impact": "string (dampaknya)",
      "better_approach": "string (seharusnya bagaimana)"
    }
  ],
  "narrative": "string (2-3 paragraf, personal, merujuk aksi spesifik user)",
  "top_improvements": [
    {
      "dimension": "string",
      "advice": "string (actionable, spesifik)"
    }
  ],
  "positive_behaviors": ["string"]
}
```"""

class ClaudeAnalyzer:
    def __init__(self):
        self.client = anthropic.Anthropic(api_key=settings.anthropic_api_key)

    def analyze(self, session: SessionData, signals: BehavioralSignals, rag_context: str) -> dict:
        user_content = f"""
{rag_context}

=== DATA SESI SIMULASI ===
Session ID: {session.session_id}
Market Scenario: {session.market_scenario}
Durasi: {session.duration_seconds} detik
Modal Awal: Rp {session.initial_capital:,}
Nilai Akhir: Rp {session.final_portfolio_value:,.0f}
Return: {signals.final_return_pct:.1f}%

=== BEHAVIORAL SIGNALS ===
Total Transaksi: {signals.total_trades}
Panic Sell Count: {signals.panic_sell_count}
FOMO Buy Count: {signals.fomo_buy_count}
Avg Reaction Time after News: {signals.avg_reaction_time_sec:.0f} detik
News-Triggered Trade Ratio: {signals.news_triggered_ratio:.1%}
Diversification Score: {signals.diversification_score:.2f} (0=buruk, 1=baik)
Held Through Drops: {signals.held_through_drops}
Overtrading Score: {signals.overtrading_score:.2f}
Weak Dimensions: {', '.join(signals.weak_dimensions) if signals.weak_dimensions else 'tidak ada'}

=== DETAIL TRANSAKSI ===
{json.dumps([t.model_dump() for t in session.trades], indent=2, ensure_ascii=False)}
"""

        message = self.client.messages.create(
            model=settings.claude_model,
            max_tokens=2000,
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": user_content}]
        )

        response_text = message.content[0].text
        return json.loads(response_text)
