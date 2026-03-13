"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Role } from "@/lib/types";
import { useAuthStore } from "@/lib/stores/authStore";
import useAuthReady from "@/lib/hooks/useAuthReady";

export default function ProtectedRoute({
  children,
  role,
  redirectTo = "/login"
}: {
  children: ReactNode;
  role?: Role;
  redirectTo?: string;
}) {
  const router = useRouter();
  const ready = useAuthReady();
  const token = useAuthStore((state) => state.token);
  const currentRole = useAuthStore((state) => state.role);

  useEffect(() => {
    if (!ready) return;
    if (!token) {
      router.replace(redirectTo);
      return;
    }
    if (role && currentRole !== role) {
      router.replace(redirectTo);
    }
  }, [ready, token, role, currentRole, router, redirectTo]);

  if (!ready) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-slate-500">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
