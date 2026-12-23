
const API_URL = import.meta.env.VITE_API_URL;

export const apiRequest = async (endpoint, options = {}, token = null) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Respostas sem conteúdo, como HTTP 204.
  if (response.status === 204) {
    if (!response.ok) {
      throw new Error("Erro na requisição.");
    }

    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.detail || "Erro na requisição.");
  }

  return data;
};
