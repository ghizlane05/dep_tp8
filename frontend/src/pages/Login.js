import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../services/api";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = isLogin ? await login(form) : await register(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
          {isLogin ? "Connexion" : "Inscription"}
        </h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              style={styles.input} placeholder="Nom complet"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          )}
          <input
            style={styles.input} type="email" placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            style={styles.input} type="password" placeholder="Mot de passe"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button type="submit" style={styles.btn}>
            {isLogin ? "Se connecter" : "S'inscrire"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "16px" }}>
          {isLogin ? "Pas de compte ? " : "Déjà un compte ? "}
          <span style={styles.toggle} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "S'inscrire" : "Se connecter"}
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex", justifyContent: "center", alignItems: "center",
    minHeight: "80vh", background: "#ecf0f1",
  },
  card: {
    background: "white", padding: "40px", borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "360px",
  },
  input: {
    width: "100%", padding: "10px", margin: "8px 0", display: "block",
    border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box",
  },
  btn: {
    width: "100%", padding: "12px", background: "#2c3e50", color: "white",
    border: "none", borderRadius: "4px", cursor: "pointer", marginTop: "8px",
  },
  error: { color: "#e74c3c", textAlign: "center", marginBottom: "12px" },
  toggle: { color: "#3498db", cursor: "pointer", fontWeight: "bold" },
};

export default Login;
