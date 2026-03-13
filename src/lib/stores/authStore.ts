import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Role, User } from "@/lib/types";

const normalizeRole = (role?: string | null) => {
  if (!role) return null;
  return role.toUpperCase() as Role;
};

type AuthState = {
  token: string | null;
  user: User | null;
  role: Role | null;
  setSession: (token: string, user: User) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      role: null,
      setSession: (token, user) => {
        const normalizedRole = normalizeRole(user.role);
        const normalizedUser = { ...user, role: normalizedRole as Role };
        if (typeof window !== "undefined") {
          localStorage.setItem("organic_token", token);
        }
        set({ token, user: normalizedUser, role: normalizedRole });
      },
      clearSession: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("organic_token");
        }
        set({ token: null, user: null, role: null });
      }
    }),
    {
      name: "organic_auth",
      storage: typeof window !== "undefined" ? createJSONStorage(() => localStorage) : undefined,
      partialize: (state) => ({ token: state.token, user: state.user, role: state.role })
    }
  )
);
