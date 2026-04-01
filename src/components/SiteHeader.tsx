"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { useCartStore } from "@/lib/stores/cartStore";
import { useAuthStore } from "@/lib/stores/authStore";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Skincare" },
  { href: "/profile", label: "Profile" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const itemCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);

  const initial = user?.fullname?.trim()?.[0] || user?.email?.trim()?.[0] || "";

  const handleLogout = () => {
    clearSession();
    router.replace("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold">
          Dashdii Organics
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "transition hover:text-moss",
                pathname === link.href ? "text-moss" : "text-slate-600"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink">
            <span className="sr-only">Cart</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
              <path d="M3 3h2l2.2 10.5a1 1 0 0 0 1 .8h8.4a1 1 0 0 0 1-.8L19 7H6" />
            </svg>
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-moss text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            ) : null}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-moss text-sm font-semibold text-white">
                {initial.toUpperCase()}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-ink px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-white"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-ink px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
