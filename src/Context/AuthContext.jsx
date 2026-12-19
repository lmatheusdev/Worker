import { useEffect, useState } from "react";
import { apiRequest } from "../Services/api";
import { AuthContext } from "./auth-context";


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verificarAutenticacao = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const usuario = await apiRequest("/api/auth/me", {}, token);

        setUser({
          ...usuario,
          token,
        });
      } catch (error) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verificarAutenticacao();
  }, []);

  const login = async (nome, senha) => {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ nome, senha }),
    });

    localStorage.setItem("token", data.access_token);

    setUser({
      ...data.usuario,
      token: data.access_token,
    });

    return data.usuario;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
