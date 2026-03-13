"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <ProtectedRoute role="ADMIN" redirectTo="/admin/login">
      <AdminShell>{children}</AdminShell>
    </ProtectedRoute>
  );
}
