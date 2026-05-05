package db

type Hospital struct {
	ID                int     `json:"id"`
	Name              string  `json:"name"`
	Address           string  `json:"address"`
	Latitude          float64 `json:"latitude"`
	Longitude         float64 `json:"longitude"`
	Capacity          int     `json:"capacity"`
	EmergencyServices bool    `json:"emergency_services"`
	EmergencyHours    string  `json:"emergency_hours"`
}

type BloodStock struct {
	BloodGroup     string `json:"blood_group"`
	UnitsAvailable int    `json:"units_available"`
}

// Get all hospitals
func GetAllHospitals() ([]Hospital, error) {
	rows, err := DB.Query(`
		SELECT id, name, address, latitude, longitude, capacity, emergency_services, emergency_hours 
		FROM hospitals`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var hospitals []Hospital
	for rows.Next() {
		var h Hospital
		if err := rows.Scan(
			&h.ID, &h.Name, &h.Address,
			&h.Latitude, &h.Longitude,
			&h.Capacity, &h.EmergencyServices,
			&h.EmergencyHours,
		); err != nil {
			return nil, err
		}
		hospitals = append(hospitals, h)
	}
	return hospitals, nil
}

// Alias for routes compatibility
func GetHospitals() ([]Hospital, error) {
	return GetAllHospitals()
}

// Add a new hospital
func AddHospital(h Hospital) (int, error) {
	var id int
	err := DB.QueryRow(
		`INSERT INTO hospitals (name, address, latitude, longitude, capacity, emergency_services, emergency_hours)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
		h.Name, h.Address, h.Latitude, h.Longitude, h.Capacity, h.EmergencyServices, h.EmergencyHours,
	).Scan(&id)
	return id, err
}

// Delete a hospital
func DeleteHospital(id int) error {
	_, err := DB.Exec(`DELETE FROM hospitals WHERE id=$1`, id)
	return err
}

// Update hospital capacity
func UpdateHospitalCapacity(id int, capacity int) error {
	_, err := DB.Exec(`UPDATE hospitals SET capacity=$1 WHERE id=$2`, capacity, id)
	return err
}

// Get blood stock for a hospital
func GetBloodStock(hospitalID int) ([]BloodStock, error) {
	rows, err := DB.Query(
		`SELECT blood_group, units_available 
         FROM blood_stock 
         WHERE hospital_id=$1`,
		hospitalID,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var stocks []BloodStock
	for rows.Next() {
		var b BloodStock
		if err := rows.Scan(&b.BloodGroup, &b.UnitsAvailable); err != nil {
			return nil, err
		}
		stocks = append(stocks, b)
	}
	return stocks, nil
}

// Insert or update blood stock for a hospital
func UpdateBloodStock(hospitalID int, bloodGroup string, units int) error {
	_, err := DB.Exec(`
        INSERT INTO blood_stock (hospital_id, blood_group, units_available)
        VALUES ($1, $2, $3)
        ON CONFLICT (hospital_id, blood_group)
        DO UPDATE SET units_available = EXCLUDED.units_available`,
		hospitalID, bloodGroup, units,
	)
	return err
}

// Update hospital emergency info
func UpdateEmergencyInfo(id int, services bool, hours string) error {
	_, err := DB.Exec(
		`UPDATE hospitals 
         SET emergency_services=$1, emergency_hours=$2 
         WHERE id=$3`,
		services, hours, id,
	)
	return err
}
