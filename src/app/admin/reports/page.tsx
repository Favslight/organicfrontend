"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import StatCard from "@/components/StatCard";
import { adminService } from "@/lib/services/api";
import type { MonthlyReportResponse } from "@/lib/types";

const formatMonth = (value?: string) => {
  if (!value) return "--";
  const date = new Date(value);
  return date.toLocaleDateString("en-NG", { month: "long", year: "numeric" });
};

export default function AdminReportsPage() {
  const [report, setReport] = useState<MonthlyReportResponse | null>(null);

  useEffect(() => {
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    adminService
      .reports({ month, year })
      .then((data) => setReport(data))
      .catch(() => setReport(null));
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Monthly reports</h1>
        <p className="text-sm text-slate-500">{formatMonth(report?.month)}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <StatCard title="Total revenue" value={`NGN ${(report?.total_revenue ?? 0).toLocaleString()}`} />
        <StatCard title="Online sales" value={`NGN ${(report?.total_online_sales ?? 0).toLocaleString()}`} />
        <StatCard title="Physical sales" value={`NGN ${(report?.total_physical_sales ?? 0).toLocaleString()}`} />
        <StatCard title="Restock events" value={`${report?.total_restocks ?? 0}`} />
      </div>

      <Card>
        <h2 className="text-lg font-semibold">Report summary</h2>
        <p className="mt-2 text-sm text-slate-600">
          This backend response includes totals for revenue, online sales, physical sales, and restock events for the
          selected month.
        </p>
      </Card>
    </div>
  );
}
