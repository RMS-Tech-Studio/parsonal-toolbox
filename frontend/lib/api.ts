import axios, { AxiosError } from "axios";

/**
 * Base URL de l'API
 * (ex: http://localhost:8000)
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/**
 * Instance Axios
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false, // true si tu passes aux cookies httpOnly
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * 🔐 Injecte automatiquement le token dans chaque requête
 */
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * 🚨 Gestion globale des erreurs
 */
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized – token invalide ou expiré");

      // Optionnel : auto-logout
      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token");
        // window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Helpers typés
 */
export const get = <T>(url: string, params?: object) =>
  api.get<T>(url, { params }).then((r) => r.data);

export const post = <T>(url: string, data?: unknown) =>
  api.post<T>(url, data).then((r) => r.data);

export const put = <T>(url: string, data?: unknown) =>
  api.put<T>(url, data).then((r) => r.data);

export const patch = <T>(url: string, data?: unknown) =>
  api.patch<T>(url, data).then((r) => r.data);

export const del = <T>(url: string) =>
  api.delete<T>(url).then((r) => r.data);
