"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import PublicLayout from "@/components/PublicLayout";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { authService } from "@/lib/services/api";
import { useAuthStore } from "@/lib/stores/authStore";
import Link from "next/link";

const resolveRedirect = (role?: string) => {
  const normalized = role?.toUpperCase();
  if (normalized === "ADMIN") return "/admin/dashboard";
  if (normalized === "SALES_GIRL") return "/sales/record-sale";
  return "/";
};

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await authService.login({ email, password });
      const token = response?.token || response?.data?.token;
      const user = response?.user || response?.data?.user;
      if (token && user) {
        setSession(token, user);
        const destination = resolveRedirect(user.role);
        router.replace(destination);
        router.refresh();
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <section className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-16">
        <Card className="w-full max-w-md">
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="text-sm text-slate-600">Sign in to continue shopping.</p>
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {error ? <p className="text-xs text-red-500">{error}</p> : null}
            <Button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </Button>
          </form>
          <div className="mt-4 flex flex-col gap-2 text-center text-sm">
            <Link href="/" className="text-slate-600 hover:text-moss">
              ← Back to home
            </Link>
            <p className="text-slate-500">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-medium text-moss hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </Card>
      </section>
    </PublicLayout>
  );
}
