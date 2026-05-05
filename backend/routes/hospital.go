package routes

import (
	"net/http"
	"strconv"

	"pulsechain-backend/auth"
	"pulsechain-backend/db"

	"github.com/gin-gonic/gin"
)

func HospitalRoutes(r *gin.Engine) {
	// ✅ Get all hospitals (public)
	r.GET("/hospitals", func(c *gin.Context) {
		hospitals, err := db.GetHospitals() // FIXED: function name changed
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, hospitals)
	})

	// Add new hospital (admin only)
	r.POST("/hospitals", auth.AuthMiddleware(), auth.AdminRequired(), func(c *gin.Context) {
		var h db.Hospital
		if err := c.BindJSON(&h); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid body"})
			return
		}
		id, err := db.AddHospital(h)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		h.ID = id
		c.JSON(http.StatusOK, h)
	})

	// Delete hospital (admin only)
	r.DELETE("/hospitals/:id", auth.AuthMiddleware(), auth.AdminRequired(), func(c *gin.Context) {
		id, err := strconv.Atoi(c.Param("id"))
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid hospital id"})
			return
		}
		if err := db.DeleteHospital(id); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"message": "deleted"})
	})

	// Update hospital capacity (admin only)
	r.PUT("/hospitals/:id/capacity", auth.AuthMiddleware(), auth.AdminRequired(), func(c *gin.Context) {
		id, err := strconv.Atoi(c.Param("id"))
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid hospital id"})
			return
		}
		var body struct {
			Capacity int `json:"capacity"`
		}
		if err := c.BindJSON(&body); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid body"})
			return
		}
		if err := db.UpdateHospitalCapacity(id, body.Capacity); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"message": "capacity updated"})
	})

	// Get blood stock for a hospital (public)
	r.GET("/hospitals/:id/blood", func(c *gin.Context) {
		id, err := strconv.Atoi(c.Param("id"))
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid hospital id"})
			return
		}
		stocks, err := db.GetBloodStock(id)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, stocks)
	})

	// Update blood stock for a hospital (admin only)
	r.PUT("/hospitals/:id/blood", auth.AuthMiddleware(), auth.AdminRequired(), func(c *gin.Context) {
		id, err := strconv.Atoi(c.Param("id"))
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid hospital id"})
			return
		}
		var body struct {
			BloodGroup string `json:"blood_group"`
			Units      int    `json:"units"`
		}
		if err := c.BindJSON(&body); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid body"})
			return
		}
		if err := db.UpdateBloodStock(id, body.BloodGroup, body.Units); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"message": "blood stock updated"})
	})

	// Update hospital emergency info (admin only)
	r.PUT("/hospitals/:id/emergency", auth.AuthMiddleware(), auth.AdminRequired(), func(c *gin.Context) {
		id, err := strconv.Atoi(c.Param("id"))
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid hospital id"})
			return
		}
		var body struct {
			Services bool   `json:"emergency_services"`
			Hours    string `json:"emergency_hours"`
		}
		if err := c.BindJSON(&body); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid body"})
			return
		}
		if err := db.UpdateEmergencyInfo(id, body.Services, body.Hours); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"message": "emergency info updated"})
	})
}
