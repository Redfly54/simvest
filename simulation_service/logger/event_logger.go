package logger

import (
	"encoding/json"
	"log"
	"simvest/simulation/models"
)

// EventLogger logs all user actions with context for debugging and audit purposes.
type EventLogger struct{}

func New() *EventLogger {
	return &EventLogger{}
}

// Log writes an EventLog entry to stdout in JSON format.
func (l *EventLogger) Log(event models.EventLog) {
	data, err := json.Marshal(event)
	if err != nil {
		log.Printf("failed to marshal event log: %v", err)
		return
	}
	log.Printf("[EVENT] %s", string(data))
}
