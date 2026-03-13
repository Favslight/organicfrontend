"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { authService } from "@/lib/services/api";
import { useAuthStore } from "@/lib/stores/authStore";
import type { User } from "@/lib/types";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);
  const token = useAuthStore((state) => state.token);
  const [profile, setProfile] = useState<User | null>(user);
  const [fullname, setFullname] = useState(user?.fullname || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    authService
      .getProfile()
      .then((data) => {
        setProfile(data);
        setFullname(data.fullname);
        setEmail(data.email);
        setPhone(data.phone || "");
        if (token) {
          setSession(token, data);
        }
      })
      .catch(() => {
        setError("Unable to load profile.");
      });
  }, [setSession, token]);

  const handleProfileUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const updated = await authService.updateProfile({ fullname, phone });
      const newProfile = { ...profile, ...updated } as User;
      setProfile(newProfile);
      if (token) {
        setSession(token, newProfile);
      }
      setMessage("Profile updated.");
    } catch (err) {
      setError("Profile update failed.");
    }
  };

  const handlePasswordChange = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await authService.changePassword({ password: newPassword });
      setNewPassword("");
      setMessage("Password updated.");
    } catch (err) {
      setError("Password update failed.");
    }
  };

  const handleDelete = async () => {
    setMessage(null);
    setError(null);
    try {
      await authService.deleteAccount();
      clearSession();
    } catch (err) {
      setError("Account deletion failed.");
    }
  };

  return (
    <PublicLayout>
      <ProtectedRoute>
        <section className="mx-auto w-full max-w-5xl px-6 py-12">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-moss">Account</p>
              <h1 className="text-3xl font-semibold">Profile</h1>
            </div>
            <Button variant="ghost" onClick={clearSession}>
              Logout
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <h2 className="text-lg font-semibold">Personal details</h2>
              <form className="mt-4 flex flex-col gap-4" onSubmit={handleProfileUpdate}>
                <Input label="Full name" value={fullname} onChange={(event) => setFullname(event.target.value)} />
                <Input label="Email" type="email" value={email} disabled helperText="Email is locked" />
                <Input label="Phone" value={phone} onChange={(event) => setPhone(event.target.value)} />
                <Button type="submit">Save changes</Button>
              </form>
            </Card>
            <div className="flex flex-col gap-6">
              <Card>
                <h2 className="text-lg font-semibold">Change password</h2>
                <form className="mt-4 flex flex-col gap-4" onSubmit={handlePasswordChange}>
                  <Input
                    label="New password"
                    type="password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                  />
                  <Button type="submit">Update password</Button>
                </form>
              </Card>
              <Card>
                <h2 className="text-lg font-semibold">Delete account</h2>
                <p className="mt-2 text-sm text-slate-600">
                  This will permanently remove your account and order history.
                </p>
                <Button className="mt-4" variant="danger" onClick={handleDelete}>
                  Delete account
                </Button>
              </Card>
            </div>
          </div>
          {message ? <p className="mt-4 text-sm text-moss">{message}</p> : null}
          {error ? <p className="mt-2 text-sm text-red-500">{error}</p> : null}
        </section>
      </ProtectedRoute>
    </PublicLayout>
  );
}
