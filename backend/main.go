package main

import (
	"pulsechain-backend/db"
	"pulsechain-backend/routes"
	"time"

	// "pulsechain/backend/db"
	// "pulsechain/backend/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	db.Connect()

	r := gin.Default()

	// CORS fix
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"}, // 👈 add "Authorization"
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// r.GET("/ping", func(c *gin.Context) { c.JSON(200, gin.H{"message": "pong"}) })
	// // Routes
	routes.AuthRoutes(r)
	routes.HospitalRoutes(r)

	r.Run(":8080")
}
