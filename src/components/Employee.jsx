import React, { useEffect, useState } from "react";
import api from "../services/api";

function Employee() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/employees/getAll")
      .then(response => {
        setEmployees(response.data);
        setLoading(false);
      })
      .catch(err => {
  console.error("Çalışan yükleme hatası:", err.message || err);
  setError("Çalışanlar yüklenirken hata oluştu.");
  setLoading(false);
});

  }, []);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Çalışan Listesi</h2>
      <table border="1" cellPadding="5" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Ad</th>
            <th>Soyad</th>
            <th>Email</th>
            <th>Telefon</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.ad}</td>
              <td>{emp.soyad}</td>
              <td>{emp.email}</td>
              <td>{emp.telefon}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employee;
