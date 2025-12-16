"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/lib/api";
import { isTokenExpired } from "@/lib/jwt";

type User = {
  username: string;
};

type LoginPayload = {
  username: string;
  password: string;
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  /* ----------------------------------------
     LOGOUT
  ---------------------------------------- */
  const logout = useCallback(() => {
    localStorage.removeItem("access_token");
    setUser(null);
  }, []);

  /* ----------------------------------------
     FETCH CURRENT USER
  ---------------------------------------- */
  const fetchMe = useCallback(async () => {
    try {
      const res = await api.get<User>("/auth/me");
      setUser(res.data);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  /* ----------------------------------------
     LOGIN
  ---------------------------------------- */
  const login = useCallback(
    async ({ username, password }: LoginPayload) => {
      const res = await api.post(
        "/auth/login",
        new URLSearchParams({ username, password }),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      const token = res.data.access_token;
      localStorage.setItem("access_token", token);

      await fetchMe();
    },
    [fetchMe]
  );

  /* ----------------------------------------
     INIT AUTH STATE
  ---------------------------------------- */
  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token || isTokenExpired(token)) {
      logout();
      setLoading(false);
      return;
    }

    fetchMe();
  }, [fetchMe, logout]);

  return {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
  };
}
