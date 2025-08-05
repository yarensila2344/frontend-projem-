import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null); // Önce hata sıfırla
    try {
      await login(username, password);
      navigate("/connect");
    } catch (err) {
      // Konsola detaylı hatayı yaz, kullanıcıya gösterme
      console.error("Giriş başarısız:", err);
      // Hata mesajı gösterme, istediğin için yorum satırı bıraktım
      // setError("Giriş başarısız. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "400px", margin: "auto" }}>
      <h2>Giriş Yap</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Kullanıcı Adı</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Şifre</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        {/* Eğer ileride hata göstermek istersen aşağıdaki satırı açabilirsin */}
        {/* {error && <p style={{ color: "red" }}>{error}</p>} */}
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Giriş
        </button>
      </form>
    </div>
  );
}

export default Login;
