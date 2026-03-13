"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import PublicLayout from "@/components/PublicLayout";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { authService } from "@/lib/services/api";

export default function SignupPage() {
  const router = useRouter();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authService.signup({ fullname, email, phone, password });
      router.replace("/login");
    } catch (err) {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <section className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-16">
        <Card className="w-full max-w-md">
          <h1 className="text-2xl font-semibold">Create account</h1>
          <p className="text-sm text-slate-600">Start your organic skincare routine today.</p>
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <Input label="Full name" value={fullname} onChange={(event) => setFullname(event.target.value)} required />
            <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <Input label="Phone" value={phone} onChange={(event) => setPhone(event.target.value)} required />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {error ? <p className="text-xs text-red-500">{error}</p> : null}
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Sign up"}
            </Button>
          </form>
        </Card>
      </section>
    </PublicLayout>
  );
}
