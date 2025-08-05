import React, { useEffect, useState } from "react";
import api from "../services/api";

function Project() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/projects")
      .then(response => {
        setProjects(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Proje yükleme hatası:", err);
        setError("Projeler yüklenirken hata oluştu. Yeniden deneyin.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Projeler</h2>
      <table border="1" cellPadding="5" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Proje Adı</th>
            <th>Açıklama</th>
            <th>Durum</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(proj => (
            <tr key={proj.id}>
              <td>{proj.id}</td>
              <td>{proj.name}</td>
              <td>{proj.description}</td>
              <td>{proj.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Project;
