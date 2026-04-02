"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/lib/stores/authStore";

export default function SalesShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const clearSession = useAuthStore((state) => state.clearSession);

  const handleLogout = () => {
    clearSession();
    router.replace("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-mint">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold">
            Dashdii Organics
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/sales/record-sale" className="text-sm font-medium text-slate-600 hover:text-moss">
              Dashboard
            </Link>
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-moss">
              Home
            </Link>
            <Button variant="outline" className="px-3 py-1.5 text-xs" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white/80 p-4 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-moss text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                <path d="M12 2C8 6 6 9.5 6 13a6 6 0 0 0 12 0c0-3.5-2-7-6-11Z" />
              </svg>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Sales desk</p>
              <h2 className="text-lg font-semibold">Dashdii Organics</h2>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
