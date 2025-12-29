import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import CheckStatus from "./pages/CheckStatus";



function App() {
  const isAdminLoggedIn = localStorage.getItem("adminLoggedIn") === "true";

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/check-status" element={<CheckStatus />} />

        <Route
          path="/admin"
          element={isAdminLoggedIn ? <Admin /> : <Navigate to="/admin-login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
