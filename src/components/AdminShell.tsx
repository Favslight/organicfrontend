"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/lib/stores/authStore";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/restock", label: "Restock" },
  { href: "/admin/orders", label: "Online Orders" },
  { href: "/admin/physical-sales", label: "Physical Sales" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/reports", label: "Reports" }
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const clearSession = useAuthStore((state) => state.clearSession);

  const handleLogout = () => {
    clearSession();
    router.replace("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-sand">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold">
            Dashdii Organics
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="text-sm font-medium text-slate-600 hover:text-moss">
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

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row">
        <aside className="hidden w-56 flex-shrink-0 flex-col gap-4 rounded-3xl bg-white p-6 shadow-soft md:flex">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Admin space</p>
            <h2 className="text-lg font-semibold">Dashdii Organics</h2>
          </div>
          <nav className="flex flex-col gap-2 text-sm text-slate-600">
            {links.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "rounded-xl px-3 py-2 transition",
                    isActive ? "bg-mint text-moss" : "hover:bg-slate-100"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </aside>

        <div className="flex w-full flex-col gap-6">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 p-3 shadow-soft md:hidden">
            <span className="text-sm font-semibold">Admin</span>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
          <div className="flex gap-2 overflow-x-auto rounded-2xl bg-white/80 p-3 shadow-soft md:hidden">
            {links.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold",
                    isActive ? "bg-mint text-moss" : "bg-white text-slate-600"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
