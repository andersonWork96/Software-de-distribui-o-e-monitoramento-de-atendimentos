import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const mensagem =
      error?.response?.data?.message ||
      error?.message ||
      "Erro inesperado ao comunicar com o servidor";
    return Promise.reject(new Error(mensagem));
  }
);
