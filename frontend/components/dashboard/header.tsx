"use client";

import { Box , LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import ThemeToggleButton1 from "../theme-toggle";

export default function Header() {
  const { logout, isAuthenticated } = useAuth();
  const router = useRouter();

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-[var(--foreground)]/20
        bg-[var(--background)]/40
        backdrop-blur-xl min-w-[100vw] w-screen
      "
    >
      <div className="mx-auto max-w-7xl px-6 min-w-[90vw]">
        <div className="flex h-16 items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-1">
            <Box  className="h-6 w-6 text-[var(--foreground)]" />
            <span className="font-title text-lg tracking-wide text-[var(--foreground)]">
              2Blox
            </span>
            <Box  className="h-6 w-6 text-[var(--foreground)]" />
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-[2rem]">
            <button
            onClick={handleLogout}
            className="
              flex items-center gap-2
              border border-[var(--foreground)]/60
              px-3 py-1.5
              text-xs uppercase tracking-widest
              text-[var(--foreground)]
              transition
              hover:bg-[var(--foreground)]
              hover:text-[var(--background)]
            "
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
          <ThemeToggleButton1/>
          </div>
        </div>
      </div>
    </header>
  );
}
