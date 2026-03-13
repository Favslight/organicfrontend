"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { adminService } from "@/lib/services/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = () => {
    adminService.users().then(setUsers).catch(() => setUsers([]));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateSalesGirl = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await adminService.createSalesGirl({ fullname, email, phone, password });
      setMessage("Sales girl created.");
      setFullname("");
      setEmail("");
      setPhone("");
      setPassword("");
      loadUsers();
    } catch (err) {
      setError("Unable to create sales girl.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <h1 className="text-2xl font-semibold">Create sales girl</h1>
        <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={handleCreateSalesGirl}>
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
          <div className="md:col-span-2">
            <Button type="submit">Create sales girl</Button>
          </div>
        </form>
        {message ? <p className="mt-3 text-sm text-moss">{message}</p> : null}
        {error ? <p className="mt-2 text-sm text-red-500">{error}</p> : null}
      </Card>

      <Card>
        <h2 className="text-2xl font-semibold">Users</h2>
        <div className="mt-4 flex flex-col gap-3">
          {users.length === 0 ? (
            <p className="text-sm text-slate-500">No users yet.</p>
          ) : (
            users.map((user) => (
              <div key={user.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/70 p-3">
                <div>
                  <p className="text-sm font-semibold">{user.fullname}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <Badge tone="neutral">{user.role}</Badge>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
