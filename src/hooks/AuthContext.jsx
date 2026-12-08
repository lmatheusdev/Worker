
import { createContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const setor = localStorage.getItem('setor');

    if (token && setor) {
      setUser({ token, setor });
    }

    setLoading(false);
  }, []);

  const login = async (name, senha) => {
    const response = await fetch('https://agent-worker-3xk9.onrender.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, senha }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Erro ao realizar login');
    }

    const data = await response.json();

    localStorage.setItem('token', data.access_token);
    localStorage.setItem('setor', data.setor);

    setUser({ token: data.access_token, setor: data.setor });

    return data.setor;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('setor');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ login, logout, user, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
