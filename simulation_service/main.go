package main

import (
	"simvest/simulation/config"
	"simvest/simulation/handlers"
	"simvest/simulation/ws"

	"github.com/gin-gonic/gin"
)

func main() {
	cfg := config.Load()

	hub := ws.NewHub()
	go hub.Run()

	sessionHandler := handlers.NewSessionHandler(hub, cfg)

	r := gin.Default()
	r.Use(func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	api := r.Group("/api")
	{
		api.POST("/sessions", sessionHandler.CreateSession)
		api.GET("/sessions/:sessionId", sessionHandler.GetSession)
		api.POST("/trades", sessionHandler.ExecuteTrade)
	}

	r.GET("/ws/:sessionId", sessionHandler.ConnectWS)
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "service": "simvest-simulation"})
	})

	r.Run(":" + cfg.Port)
}
