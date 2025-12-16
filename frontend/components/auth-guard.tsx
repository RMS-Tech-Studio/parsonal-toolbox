"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

export default function AuthGuard({
  children,
}: {
  children: ReactNode;
}) {
  const { isAuthenticated, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      logout();
      router.replace("/login");
    }
  }, [loading, isAuthenticated, logout, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-[var(--foreground)]/60">
        Vérification de session…
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return <>{children}</>;
}
