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
      <div className="mt-4 flex flex-col gap-4">
        {sales.length === 0 ? (
          <p className="text-sm text-slate-500">No physical sales recorded.</p>
        ) : (
          sales.map((sale) => (
            <div key={sale.id} className="rounded-2xl bg-white/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">
                    {sale.sales_girl_name ? `By: ${sale.sales_girl_name}` : `Sale #${sale.id}`}
                  </p>
                  <p className="text-xs text-slate-500">
                    {sale.created_at ? new Date(sale.created_at).toLocaleString() : ""}
                  </p>
                </div>
                <p className="text-sm font-semibold">NGN {sale.total.toLocaleString()}</p>
              </div>

              {sale.items && sale.items.length > 0 && (
                <ul className="mt-3 flex flex-col gap-1 border-t border-slate-200 pt-2">
                  {sale.items.map((item) => (
                    <li key={item.id ?? `${item.product_id}-${item.quantity}`} className="text-sm text-slate-700">
                      <span className="font-medium">{item.product_name || `Product #${item.product_id}`}</span>
                      {" — "}
                      Qty: {item.quantity}
                      {" — "}
                      Price: NGN {item.price.toLocaleString()}
                      {" — "}
                      Total: NGN {(item.total ?? item.price * item.quantity).toLocaleString()}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
