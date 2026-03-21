package handlers

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"simvest/simulation/models"
)

type TradeRequest struct {
	SessionID string `json:"session_id" binding:"required"`
	Action    string `json:"action" binding:"required"`
	StockID   string `json:"stock_id" binding:"required"`
	Quantity  int    `json:"quantity" binding:"required,min=1"`
}

func (h *SessionHandler) ExecuteTrade(c *gin.Context) {
	var req TradeRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	val, ok := activeSessions.Load(req.SessionID)
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "session not found"})
		return
	}
	state := val.(*SessionState)

	state.mu.Lock()
	defer state.mu.Unlock()

	if !state.Active {
		c.JSON(http.StatusBadRequest, gin.H{"error": "session not active"})
		return
	}

	// Get current prices
	currentPrices := state.PriceEngine.GetCurrentPrices()
	price, ok := currentPrices[req.StockID]
	if !ok {
		c.JSON(http.StatusBadRequest, gin.H{"error": "stock not found"})
		return
	}

	totalCost := price * float64(req.Quantity)
	tickSec := int(time.Since(state.StartTime).Seconds())

	// Determine trade context
	trend := "stable"
	if price > price*1.02 {
		trend = "rising"
	} else if price < price*0.98 {
		trend = "falling"
	}

	// Check for recent news (within 120 sec)
	recentNews := false
	var secondsAfterNews *int
	for _, news := range state.Session.NewsEvents {
		if news.AffectedID == req.StockID {
			diff := tickSec - news.TriggerSec
			if diff >= 0 && diff <= 120 {
				recentNews = true
				secondsAfterNews = &diff
				break
			}
		}
	}

	// Execute trade
	switch req.Action {
	case "BUY":
		if state.Portfolio.Cash < totalCost {
			c.JSON(http.StatusBadRequest, gin.H{"error": "insufficient cash"})
			return
		}
		state.Portfolio.Cash -= totalCost
		state.Portfolio.Holdings[req.StockID] += req.Quantity

	case "SELL":
		if state.Portfolio.Holdings[req.StockID] < req.Quantity {
			c.JSON(http.StatusBadRequest, gin.H{"error": "insufficient shares"})
			return
		}
		state.Portfolio.Cash += totalCost
		state.Portfolio.Holdings[req.StockID] -= req.Quantity
	}

	// Find company archetype
	archetype := "unknown"
	for _, company := range state.Session.Companies {
		if company.ID == req.StockID {
			archetype = string(company.Archetype)
			break
		}
	}

	// Calculate portfolio percentage
	totalValue := state.Portfolio.Cash
	for stockID, shares := range state.Portfolio.Holdings {
		if p, ok := currentPrices[stockID]; ok {
			totalValue += p * float64(shares)
		}
	}
	portfolioPct := (price * float64(req.Quantity)) / totalValue * 100
	state.Portfolio.Value = totalValue - state.Portfolio.Cash

	// Log event
	eventLog := models.EventLog{
		SessionID:        req.SessionID,
		TimestampSec:     tickSec,
		Action:           req.Action,
		StockID:          req.StockID,
		StockArchetype:   archetype,
		PriceAtAction:    price,
		Quantity:         req.Quantity,
		PortfolioPct:     portfolioPct,
		PriceTrend:       trend,
		PriceChangePct:   0, // simplified
		RecentNewsEvent:  recentNews,
		SecondsAfterNews: secondsAfterNews,
		MarketSentiment:  "neutral",
	}
	state.EventLogs = append(state.EventLogs, eventLog)

	c.JSON(http.StatusOK, gin.H{
		"success":   true,
		"portfolio": state.Portfolio,
		"event_log": eventLog,
	})
}
