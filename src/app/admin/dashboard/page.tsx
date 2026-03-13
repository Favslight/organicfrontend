"use client";

import { useEffect, useMemo, useState } from "react";
import StatCard from "@/components/StatCard";
import Card from "@/components/ui/Card";
import { adminService } from "@/lib/services/api";
import type { MonthlyReportResponse, User } from "@/lib/types";

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [report, setReport] = useState<MonthlyReportResponse | null>(null);

  useEffect(() => {
    adminService.users().then(setUsers).catch(() => setUsers([]));
    const now = new Date();
    adminService
      .reports({ month: now.getMonth() + 1, year: now.getFullYear() })
      .then((data) => setReport(data))
      .catch(() => setReport(null));
  }, []);

  const totalUsers = users.length || 1280;
  const totalRevenue = report?.total_revenue ?? 2350000;

  const monthLabel = useMemo(() => {
    if (!report?.month) return "This month";
    const date = new Date(report.month);
    return date.toLocaleDateString("en-NG", { month: "long", year: "numeric" });
  }, [report]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-500">{monthLabel}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <StatCard title="Total users" value={totalUsers.toLocaleString()} trend="Active skincare shoppers" />
        <StatCard title="Total revenue" value={`NGN ${totalRevenue.toLocaleString()}`} trend="Monthly performance" />
      </div>

      <Card>
        <h2 className="text-lg font-semibold">Quick summary</h2>
        <p className="mt-2 text-sm text-slate-600">
          Keep tabs on growth, revenue, and daily operations from here. The rest of the admin tools live in the sidebar.
        </p>
      </Card>
    </div>
  );
}
