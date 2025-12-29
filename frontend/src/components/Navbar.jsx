import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏥 Clinic Appointment System</h2>
      <Link to="/check-status">Check Status</Link>

    </nav>
  );
}

export default Navbar;
