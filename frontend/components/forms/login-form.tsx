"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";

// ----------------------
// VALIDATION
// ----------------------
const schema = z.object({
  username: z.string().min(1, "Username requis"),
  password: z.string().min(1, "Mot de passe requis"),
  botTrap: z.string().max(0), // honeypot
});

type FormValues = z.infer<typeof schema>;

// ----------------------
// COMPONENT
// ----------------------
export default function LoginForm() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      password: "",
      botTrap: "",
    },
  });

  // ----------------------
  // REDIRECT IF AUTH
  // ----------------------
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  // ----------------------
  // SUBMIT
  // ----------------------
  const onSubmit = async (data: FormValues) => {
    setServerError(null);

    // Honeypot
    if (data.botTrap !== "") return;

    try {
      await login({
        username: data.username,
        password: data.password,
      });
    } catch {
      setServerError("Identifiants invalides.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        {/* Card glass */}
        <div className="rounded-2xl border border-[var(--foreground)]/25 bg-[var(--background)]/40 backdrop-blur-xl p-8">
          <header className="mb-10">
            <h1 className="text-3xl font-title tracking-tight text-[var(--foreground)]">
              Connexion
            </h1>
            <p className="mt-2 text-sm text-[var(--foreground)]/70">
              Entrez vos identifiants pour accéder à l’application.
            </p>
          </header>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Honeypot */}
            <input
              type="text"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              {...register("botTrap")}
            />

            <Field
              label="Username"
              error={errors.username?.message}
              input={
                <input
                  type="text"
                  autoComplete="username"
                  placeholder="Votre username"
                  {...register("username")}
                  className="w-full bg-transparent outline-none text-[var(--foreground)] placeholder:text-[var(--foreground)]/40"
                />
              }
            />

            <Field
              label="Mot de passe"
              error={errors.password?.message}
              input={
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  {...register("password")}
                  className="w-full bg-transparent outline-none text-[var(--foreground)] placeholder:text-[var(--foreground)]/40"
                />
              }
            />

            {/* Server error */}
            {serverError && (
              <p className="text-sm text-red-500 border-l border-red-500/60 pl-3">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="
                w-full
                border border-[var(--foreground)]/80
                px-4 py-3
                text-[var(--foreground)]
                uppercase text-sm tracking-widest
                transition
                hover:bg-[var(--foreground)] hover:text-[var(--background)]
                disabled:opacity-60 disabled:cursor-not-allowed
              "
            >
              {isSubmitting ? "Connexion…" : "Se connecter"}
            </button>

            <p className="text-xs text-[var(--foreground)]/60">
              Astuce dev : vérifie que l’API répond bien sur{" "}
              <span className="underline">/auth/login</span>.
            </p>
          </form>
        </div>

        <footer className="mt-6 text-center text-xs text-[var(--foreground)]/50">
          RMS Toolbox • Auth
        </footer>
      </div>
    </div>
  );
}

// ----------------------
// FIELD
// ----------------------
function Field({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="uppercase text-xs tracking-widest text-[var(--foreground)]/80">
        {label}
      </label>

      <div className="border-b border-[var(--foreground)]/60 pb-2">
        {input}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
