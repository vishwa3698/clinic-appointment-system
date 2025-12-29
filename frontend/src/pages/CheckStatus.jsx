import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function CheckStatus() {
  const [input, setInput] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  const handleCheck = async () => {
    setError("");
    setAppointments([]);

    try {
      const res = await axios.get(
        `http://localhost:5000/appointments/status?phone=${input}`
      );
      setAppointments(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error checking status");
    }
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h3>Check Appointment Status</h3>

        <input
          type="text"
          placeholder="Enter Phone Number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={handleCheck}>Check Status</button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {appointments.map((app) => (
          <div
            key={app.id}
            style={{
              marginTop: "15px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          >
            <p><b>Patient:</b> {app.patient_name}</p>
            <p><b>Doctor:</b> {app.doctor_name}</p>
            <p><b>Date:</b> {new Date(app.appointment_date).toLocaleDateString()}</p>
            <p><b>Time:</b> {app.appointment_time.slice(0,5)}</p>
            <p>
              <b>Status:</b>{" "}
              <span style={{
                color:
                  app.status === "approved"
                    ? "green"
                    : app.status === "cancelled"
                    ? "red"
                    : "orange"
              }}>
                {app.status.toUpperCase()}
              </span>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default CheckStatus;
