import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Admin() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const res = await axios.get("http://localhost:5000/admin/appointments");
    setAppointments(res.data);
  };

  const handleStatusChange = async (id, status) => {
    await axios.put(`http://localhost:5000/admin/appointments/${id}`, { status });
    fetchAppointments();
  };

  return (
    <div>
      <Navbar />
      <div style={{ width: "90%", margin: "30px auto" }}>
        <h2>Admin Panel</h2>

        <table width="100%" border="1">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map(app => (
              <tr key={app.id}>
                <td>{app.patient_name}</td>
                <td>{app.doctor_name}</td>
                <td>{app.appointment_date.slice(0,10)}</td>
                <td>{app.appointment_time.slice(0,5)}</td>
                <td>{app.status}</td>
                <td>
                  <button onClick={() => handleStatusChange(app.id, "Approved")}>
                    Approve
                  </button>
                  <button onClick={() => handleStatusChange(app.id, "Cancelled")}>
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Admin;
