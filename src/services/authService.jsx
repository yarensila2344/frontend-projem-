// src/services/authService.jsx
import api from "./api";

// Giriş fonksiyonu
export const login = async (username, password) => {
  try {
    const response = await api.post("/auth/login", {
      username,
      password,
    });

    const token = response.data.token;
    const role = response.data.role; // Eğer backend'den rol geliyorsa

    // Token'ı localStorage'a kaydet
    localStorage.setItem("token", token);

    // Kullanıcı bilgilerini (username, rol) sakla (opsiyonel ama önerilir)
    localStorage.setItem("username", username);
    if (role) localStorage.setItem("role", role);

    return token;
  } catch (error) {
    console.error("Giriş başarısız:", error);
    throw error;
  }
};

// Çıkış fonksiyonu
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("role");
};

// Giriş yapmış kullanıcının rolünü al
export const getUserRole = () => {
  return localStorage.getItem("role");
};

// Giriş yapmış mı kontrol et
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};
