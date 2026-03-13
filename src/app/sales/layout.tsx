"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import SalesShell from "@/components/SalesShell";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function SalesLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/sales/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <ProtectedRoute role="SALES_GIRL" redirectTo="/sales/login">
      <SalesShell>{children}</SalesShell>
    </ProtectedRoute>
  );
}
