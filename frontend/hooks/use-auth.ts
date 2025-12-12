// frontend/hooks/use-auth.ts

"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { LoginRequest, LoginResponse, AuthState } from "@/types/auth";

const TOKEN_KEY = "api_token";

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    token: null,
    isAuthenticated: false,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      setState({
        token,
        isAuthenticated: true,
      });
    }

    setLoading(false);
  }, []);

  const login = useCallback(async (password: string) => {
    setLoading(true);

    const payload: LoginRequest = { password };

    const res = await api.post<LoginResponse, LoginRequest>(
      "/auth/login",
      payload
    );

    localStorage.setItem(TOKEN_KEY, res.access_token);

    setState({
      token: res.access_token,
      isAuthenticated: true,
    });

    setLoading(false);
    return res;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setState({
      token: null,
      isAuthenticated: false,
    });
  }, []);

  return {
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    loading,
    login,
    logout,
  };
}
