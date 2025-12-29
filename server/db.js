const mysql = require('mysql2');

// Connect to MySQL (XAMPP default)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // XAMPP default
  multipleStatements: true
});

// Create DB if not exists
const createDB = `CREATE DATABASE IF NOT EXISTS clinic_appointments; USE clinic_appointments;`;

// Create tables if not exists
const createTables = `
CREATE TABLE IF NOT EXISTS doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    doctor_name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100),
    available_days VARCHAR(50),
    start_time TIME,
    end_time TIME
);

CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    email VARCHAR(100),
    doctor_name VARCHAR(100) NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status VARCHAR(20) DEFAULT 'booked'
);
`;

connection.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL server');

    connection.query(createDB, (err) => {
        if (err) throw err;
        console.log('Database ready');

        connection.query(createTables, (err) => {
            if (err) throw err;
            console.log('Tables created or already exist');
        });
    });
});

module.exports = connection;
