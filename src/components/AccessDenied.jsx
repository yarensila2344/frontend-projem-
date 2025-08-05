import React from "react";

function AccessDenied() {
  return (
    <div style={{ padding: "2rem", textAlign: "center", color: "red" }}>
      <h2>🚫 Bu sayfaya erişim yetkiniz yok.</h2>
      <p>Lütfen yetkili bir kullanıcıyla giriş yapmayı deneyin.</p>
    </div>
  );
}

export default AccessDenied;
