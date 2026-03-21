package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/gorilla/websocket"
	"simvest/simulation/config"
	"simvest/simulation/engine"
	"simvest/simulation/models"
	"simvest/simulation/ws"
)

var upgrader = websocket.Upgrader{
	CheckOrigin: func(r *http.Request) bool { return true },
}

type SessionState struct {
	Session     models.Session
	Portfolio   models.Portfolio
	EventLogs   []models.EventLog
	PriceEngine *engine.PriceEngine
	StartTime   time.Time
	Active      bool
	mu          sync.RWMutex
}

var activeSessions = sync.Map{}

type SessionHandler struct {
	hub *ws.Hub
	cfg *config.Config
}

func NewSessionHandler(hub *ws.Hub, cfg *config.Config) *SessionHandler {
	return &SessionHandler{hub: hub, cfg: cfg}
}

func (h *SessionHandler) CreateSession(c *gin.Context) {
	scenarioConfig := engine.RandomScenario()
	companies := engine.GenerateCompanies()
	newsEvents := engine.GenerateNewsEvents(companies, scenarioConfig.Scenario, 900)

	session := models.Session{
		ID:             uuid.New().String(),
		MarketScenario: scenarioConfig.Scenario,
		Companies:      companies,
		NewsEvents:     newsEvents,
		DurationSec:    900, // 15 minutes
		InitialCapital: 10_000_000,
		CreatedAt:      time.Now(),
	}

	priceEngine := engine.NewPriceEngine(scenarioConfig, companies, newsEvents)

	state := &SessionState{
		Session:     session,
		Portfolio:   models.Portfolio{Cash: float64(session.InitialCapital), Holdings: make(map[string]int)},
		EventLogs:   []models.EventLog{},
		PriceEngine: priceEngine,
		Active:      false,
	}

	activeSessions.Store(session.ID, state)
	c.JSON(http.StatusCreated, gin.H{"session": session})
}

func (h *SessionHandler) GetSession(c *gin.Context) {
	sessionID := c.Param("sessionId")
	val, ok := activeSessions.Load(sessionID)
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "session not found"})
		return
	}
	state := val.(*SessionState)
	state.mu.RLock()
	defer state.mu.RUnlock()
	c.JSON(http.StatusOK, gin.H{"session": state.Session})
}

func (h *SessionHandler) ConnectWS(c *gin.Context) {
	sessionID := c.Param("sessionId")
	val, ok := activeSessions.Load(sessionID)
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "session not found"})
		return
	}
	state := val.(*SessionState)

	conn, err := upgrader.Upgrade(c.Writer, c.Request, nil)
	if err != nil {
		return
	}

	client := &ws.Client{SessionID: sessionID, Conn: conn, Send: make(chan []byte, 256)}
	h.hub.Register(client)

	// Start price ticker
	go h.runSimulation(sessionID, state)
	go h.writePump(client)

	conn.SetCloseHandler(func(code int, text string) error {
		h.hub.Unregister(client)
		return nil
	})

	// Keep alive read
	for {
		if _, _, err := conn.ReadMessage(); err != nil {
			h.hub.Unregister(client)
			break
		}
	}
}

func (h *SessionHandler) runSimulation(sessionID string, state *SessionState) {
	state.mu.Lock()
	state.Active = true
	state.StartTime = time.Now()
	state.mu.Unlock()

	ticker := time.NewTicker(1 * time.Second)
	defer ticker.Stop()

	tickSec := 0
	for range ticker.C {
		tickSec++

		state.mu.RLock()
		active := state.Active
		state.mu.RUnlock()

		if !active || tickSec > state.Session.DurationSec {
			h.endSession(sessionID, state)
			return
		}

		prices := state.PriceEngine.GetPricesAtTick(tickSec)

		// Check for news events to broadcast
		var activeNews *models.NewsEvent
		for i := range state.Session.NewsEvents {
			if state.Session.NewsEvents[i].TriggerSec == tickSec {
				activeNews = &state.Session.NewsEvents[i]
				break
			}
		}

		msg := gin.H{
			"type":      "PRICE_UPDATE",
			"tick":      tickSec,
			"prices":    prices,
			"remaining": state.Session.DurationSec - tickSec,
		}
		if activeNews != nil {
			msg["news_event"] = activeNews
		}

		h.hub.BroadcastToSession(sessionID, msg)
	}
}

func (h *SessionHandler) endSession(sessionID string, state *SessionState) {
	state.mu.Lock()
	state.Active = false
	state.mu.Unlock()

	// Notify frontend session ended
	h.hub.BroadcastToSession(sessionID, gin.H{"type": "SESSION_ENDED"})

	// Send event log to AI service for analysis
	go h.requestAnalysis(state)
}

func (h *SessionHandler) requestAnalysis(state *SessionState) {
	state.mu.RLock()
	defer state.mu.RUnlock()

	// Build analysis request matching Python service schema
	payload := map[string]interface{}{
		"session_id":            state.Session.ID,
		"market_scenario":       state.Session.MarketScenario,
		"duration_seconds":      state.Session.DurationSec,
		"initial_capital":       state.Session.InitialCapital,
		"final_portfolio_value": state.Portfolio.Value + state.Portfolio.Cash,
		"trades":                state.EventLogs,
		"allocation_snapshots":  []interface{}{}, // simplified for now
	}

	body, _ := json.Marshal(payload)
	resp, err := http.Post(
		fmt.Sprintf("%s/api/analysis/analyze", h.cfg.AIServiceURL),
		"application/json",
		bytes.NewBuffer(body),
	)
	if err != nil || resp.StatusCode != http.StatusOK {
		return
	}

	var result map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&result)

	// Broadcast analysis result to frontend
	h.hub.BroadcastToSession(state.Session.ID, gin.H{
		"type":     "ANALYSIS_READY",
		"analysis": result,
	})
}

func (h *SessionHandler) writePump(client *ws.Client) {
	for msg := range client.Send {
		if err := client.Conn.WriteMessage(websocket.TextMessage, msg); err != nil {
			return
		}
	}
}
