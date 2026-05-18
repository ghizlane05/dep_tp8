import React, { useState } from "react";
import { updateUser } from "../services/api";

function Profile() {
  const stored = JSON.parse(localStorage.getItem("user") || "{}");
  const [form, setForm] = useState({ name: stored.name || "", email: stored.email || "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await updateUser(stored.id, form);
      localStorage.setItem("user", JSON.stringify({ ...stored, ...data }));
      setIsError(false);
      setMessage("Profil mis à jour avec succès !");
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: "24px" }}>Mon Profil</h2>
        {message && (
          <p style={{ ...styles.msg, color: isError ? "#e74c3c" : "#27ae60" }}>{message}</p>
        )}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Nom</label>
          <input
            style={styles.input} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <label style={styles.label}>Email</label>
          <input
            style={styles.input} type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <button type="submit" style={styles.btn}>Mettre à jour</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex", justifyContent: "center",
    padding: "40px", background: "#ecf0f1", minHeight: "80vh",
  },
  card: {
    background: "white", padding: "40px", borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "420px", height: "fit-content",
  },
  label: { display: "block", fontWeight: "bold", marginBottom: "4px" },
  input: {
    width: "100%", padding: "10px", margin: "0 0 16px",
    border: "1px solid #ddd", borderRadius: "4px",
    boxSizing: "border-box", display: "block",
  },
  btn: {
    width: "100%", padding: "12px", background: "#27ae60", color: "white",
    border: "none", borderRadius: "4px", cursor: "pointer",
  },
  msg: { textAlign: "center", marginBottom: "16px", fontWeight: "bold" },
};

export default Profile;
