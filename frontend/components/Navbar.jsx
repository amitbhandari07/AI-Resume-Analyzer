
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#1f2937",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 25px"
    }}>
      <h2 style={{ color: "white", fontWeight: "bold" }}>
        AI Resume Analyzer
      </h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link style={{ color: "white", textDecoration: "none" }} to="/">Home</Link>
        <Link style={{ color: "white", textDecoration: "none" }} to="/dashboard">Dashboard</Link>
        <Link style={{ color: "white", textDecoration: "none" }} to="/about">About</Link>
        <Link style={{ color: "white", textDecoration: "none" }} to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
