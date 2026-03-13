"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { authService } from "@/lib/services/api";
import { useAuthStore } from "@/lib/stores/authStore";

export default function SalesLoginPage() {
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
      const role = user?.role?.toUpperCase?.();
      if (token && role === "SALES_GIRL") {
        setSession(token, user);
        router.replace("/sales/record-sale");
      } else {
        setError("You do not have sales access.");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-mint">
      <div className="mx-auto flex w-full max-w-md flex-col px-6 py-16">
        <Card>
          <h1 className="text-2xl font-semibold">Sales login</h1>
          <p className="text-sm text-slate-600">Record physical store sales quickly.</p>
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
        </Card>
      </div>
    </div>
  );
}
