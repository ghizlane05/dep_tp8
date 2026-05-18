import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>FullStack App</span>
      <div>
        {token ? (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/profile" style={styles.link}>Profil</Link>
            <button onClick={logout} style={styles.btn}>Déconnexion</button>
          </>
        ) : (
          <Link to="/login" style={styles.link}>Connexion</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "12px 24px", background: "#2c3e50", color: "white",
  },
  brand: { fontSize: "1.2rem", fontWeight: "bold" },
  link: { color: "white", margin: "0 12px", textDecoration: "none" },
  btn: {
    background: "#e74c3c", color: "white", border: "none",
    padding: "8px 16px", cursor: "pointer", borderRadius: "4px",
  },
};

export default Navbar;
