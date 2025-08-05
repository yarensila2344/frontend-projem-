import React, { useEffect, useState } from "react";
import api from "../services/api";

function EmployeeAssignment() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/assignments")
      .then(response => {
        setAssignments(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Çalışan atamaları yükleme hatası:", err);
        setError("Çalışan atamaları yüklenirken hata oluştu.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Çalışan Atamaları</h2>
      <table border="1" cellPadding="5" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Çalışan ID</th>
            <th>Proje ID</th>
            <th>Atama Tarihi</th>
            <th>Aktif</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map(assign => (
            <tr key={assign.id}>
              <td>{assign.id}</td>
              <td>{assign.employeeId}</td>
              <td>{assign.projectId}</td>
              <td>{new Date(assign.assignmentDate).toLocaleDateString()}</td>
              <td>{assign.active ? "Evet" : "Hayır"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeAssignment;
