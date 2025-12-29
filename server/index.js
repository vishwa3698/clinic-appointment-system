const express = require("express");
const db = require("./db");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

// BOOK APPOINTMENT
app.post("/appointments", (req, res) => {
  const { patient_name, phone, email, doctor_name, appointment_date, appointment_time } = req.body;

  const checkSql = `
    SELECT * FROM appointments 
    WHERE doctor_name=? AND appointment_date=? AND appointment_time=?
  `;

  db.query(checkSql, [doctor_name, appointment_date, appointment_time], (err, rows) => {
    if (rows.length > 0)
      return res.status(400).json({ message: "Slot already booked" });

    const insertSql = `
      INSERT INTO appointments 
      (patient_name, phone, email, doctor_name, appointment_date, appointment_time, status)
      VALUES (?, ?, ?, ?, ?, ?, 'booked')
    `;

    db.query(insertSql, [patient_name, phone, email, doctor_name, appointment_date, appointment_time],
      () => res.json({ message: "Booked" })
    );
  });
});

// AVAILABLE SLOTS
app.get("/available-slots/:doctor/:date", (req, res) => {
  const { doctor, date } = req.params;

  const sql = `
    SELECT appointment_time FROM appointments 
    WHERE doctor_name=? AND appointment_date=?
  `;

  db.query(sql, [doctor, date], (err, rows) => {
    const booked = rows.map(r => r.appointment_time);

    const allSlots = [
      "10:00:00","10:30:00","11:00:00","11:30:00",
      "12:00:00","12:30:00"
    ];

    const availableSlots = allSlots.filter(s => !booked.includes(s));
    res.json({ availableSlots });
  });
});
// Check appointment status (Patient side)
app.get("/appointments/status", (req, res) => {
  const { phone, email } = req.query;

  if (!phone && !email) {
    return res.status(400).json({ message: "Phone or Email required" });
  }

  const sql = phone
    ? `SELECT * FROM appointments WHERE phone = ? ORDER BY appointment_date DESC`
    : `SELECT * FROM appointments WHERE email = ? ORDER BY appointment_date DESC`;

  const value = phone || email;

  db.query(sql, [value], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(404).json({ message: "No appointments found" });
    }
    res.json(results);
  });
});


// ADMIN
app.get("/admin/appointments", (req, res) => {
  db.query("SELECT * FROM appointments", (err, rows) => res.json(rows));
});

app.put("/admin/appointments/:id", (req, res) => {
  db.query(
    "UPDATE appointments SET status=? WHERE id=?",
    [req.body.status, req.params.id],
    () => res.json({ message: "Updated" })
  );
});

app.listen(5000, () => console.log("Server running on 5000"));
