package ws

import (
	"encoding/json"
	"sync"

	"github.com/gorilla/websocket"
)

type Client struct {
	SessionID string
	Conn      *websocket.Conn
	Send      chan []byte
}

type Hub struct {
	clients    map[string]*Client // sessionID -> client
	broadcast  chan *Message
	register   chan *Client
	unregister chan *Client
	mu         sync.RWMutex
}

type Message struct {
	SessionID string
	Data      interface{}
}

func NewHub() *Hub {
	return &Hub{
		clients:    make(map[string]*Client),
		broadcast:  make(chan *Message, 256),
		register:   make(chan *Client),
		unregister: make(chan *Client),
	}
}

func (h *Hub) Run() {
	for {
		select {
		case client := <-h.register:
			h.mu.Lock()
			h.clients[client.SessionID] = client
			h.mu.Unlock()

		case client := <-h.unregister:
			h.mu.Lock()
			if _, ok := h.clients[client.SessionID]; ok {
				delete(h.clients, client.SessionID)
				close(client.Send)
			}
			h.mu.Unlock()

		case msg := <-h.broadcast:
			h.mu.RLock()
			client, ok := h.clients[msg.SessionID]
			h.mu.RUnlock()

			if ok {
				data, _ := json.Marshal(msg.Data)
				select {
				case client.Send <- data:
				default:
					h.mu.Lock()
					delete(h.clients, msg.SessionID)
					close(client.Send)
					h.mu.Unlock()
				}
			}
		}
	}
}

func (h *Hub) BroadcastToSession(sessionID string, data interface{}) {
	h.broadcast <- &Message{SessionID: sessionID, Data: data}
}

func (h *Hub) Register(client *Client) {
	h.register <- client
}

func (h *Hub) Unregister(client *Client) {
	h.unregister <- client
}
