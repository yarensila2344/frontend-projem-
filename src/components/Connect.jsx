import { useNavigate } from "react-router-dom";

function Connect() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    const role = localStorage.getItem("role"); // Veya token'dan, ya da context'ten rolü al

    // Örnek yetki kontrolü:
    if (role === "employee" && (path === "/employees" || path === "/assignments")) {
      // Çalışan sadece /projects sayfasına erişebilir, diğerlerine erişemez
      navigate("/access-denied");
    } else {
      navigate(path);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Bağlantılar</h2>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => handleNavigate("/employees")}>Employee</button>
        <button onClick={() => handleNavigate("/assignments")}>Employee Assignment</button>
        <button onClick={() => handleNavigate("/projects")}>Project</button>
      </div>
    </div>
  );
}

export default Connect;
