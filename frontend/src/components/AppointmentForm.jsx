import { useState } from "react";
import axios from "axios";
import "../styles/main.css";

function AppointmentForm() {
  const [formData, setFormData] = useState({
    patient_name: "",
    phone: "",
    email: "",
    doctor_name: "",
    appointment_date: "",
    appointment_time: ""
  });

  const [availableSlots, setAvailableSlots] = useState([]);

  const handleChange = async (e) => {
    const { name, value } = e.target;

    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    // Fetch slots ONLY when doctor & date are selected
    if (
      (name === "doctor_name" || name === "appointment_date") &&
      updatedForm.doctor_name &&
      updatedForm.appointment_date
    ) {
      try {
        const res = await axios.get(
          `http://localhost:5000/available-slots/${updatedForm.doctor_name}/${updatedForm.appointment_date}`
        );
        setAvailableSlots(res.data.availableSlots);
      } catch (err) {
        console.error(err);
        setAvailableSlots([]);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/appointments", formData);
      alert("✅ Appointment request submitted successfully.\n⏳ Status: Waiting for approval. Please check appointment status later.");


      // RESET FORM ONLY ON SUCCESS
      setFormData({
        patient_name: "",
        phone: "",
        email: "",
        doctor_name: "",
        appointment_date: "",
        appointment_time: ""
      });
      setAvailableSlots([]);

    } catch (err) {
      alert(err.response?.data?.message || "Error booking appointment ❌");
    }
  };

  return (
    <div className="form-container">
      <h3>Book Appointment</h3>
      

      <form onSubmit={handleSubmit}>
        <input
          name="patient_name"
          placeholder="Patient Name"
          value={formData.patient_name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        {/* Doctor dropdown (RESTORED ✅) */}
        <select
          name="doctor_name"
          value={formData.doctor_name}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>
          <option value="Dr. Mehta">Dr. Mehta</option>
          <option value="Dr. Shah">Dr. Shah</option>
        </select>

        <input
          type="date"
          name="appointment_date"
          value={formData.appointment_date}
          onChange={handleChange}
          required
        />

        {/* Available slots dropdown */}
        <select
          name="appointment_time"
          value={formData.appointment_time}
          onChange={handleChange}
          required
        >
          <option value="">Select Time Slot</option>
          {availableSlots.map((slot, index) => (
            <option key={index} value={slot}>
              {slot.slice(0, 5)}
            </option>
          ))}
        </select>

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}

export default AppointmentForm;
