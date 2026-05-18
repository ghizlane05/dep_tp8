import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    getUsers()
      .then(({ data }) => setUsers(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    await deleteUser(id);
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  return (
    <div style={styles.container}>
      <h1>Dashboard</h1>
      <p>Bienvenue, <strong>{currentUser.name}</strong> !</p>
      <h2>Utilisateurs enregistrés ({users.length})</h2>
      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Nom</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Rôle</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} style={styles.tr}>
                <td style={styles.td}>{u.name}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>{u.role}</td>
                <td style={styles.td}>
                  {u._id !== currentUser.id && (
                    <button onClick={() => handleDelete(u._id)} style={styles.deleteBtn}>
                      Supprimer
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "32px", maxWidth: "900px", margin: "0 auto" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "16px" },
  th: {
    background: "#2c3e50", color: "white", padding: "12px",
    textAlign: "left",
  },
  tr: { borderBottom: "1px solid #ddd" },
  td: { padding: "12px" },
  deleteBtn: {
    background: "#e74c3c", color: "white", border: "none",
    padding: "6px 14px", borderRadius: "4px", cursor: "pointer",
  },
};

export default Dashboard;
