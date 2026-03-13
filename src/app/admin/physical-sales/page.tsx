"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import { orderService } from "@/lib/services/api";
import type { PhysicalSale } from "@/lib/types";

export default function AdminPhysicalSalesPage() {
  const [sales, setSales] = useState<PhysicalSale[]>([]);

  useEffect(() => {
    orderService.physicalSales().then(setSales).catch(() => setSales([]));
  }, []);

  return (
    <Card>
      <h1 className="text-2xl font-semibold">Physical store sales</h1>
      <div className="mt-4 flex flex-col gap-3">
        {sales.length === 0 ? (
          <p className="text-sm text-slate-500">No physical sales recorded.</p>
        ) : (
          sales.map((sale) => (
            <div key={sale.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/70 p-3">
              <div>
                <p className="text-sm font-semibold">{sale.sales_girl || `Sale #${sale.id}`}</p>
                <p className="text-xs text-slate-500">{sale.created_at}</p>
              </div>
              <p className="text-sm font-semibold">NGN {(sale.total_amount ?? sale.total ?? 0).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
