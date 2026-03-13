"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { orderService } from "@/lib/services/api";
import type { Order } from "@/lib/types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    orderService.onlineOrders().then(setOrders).catch(() => setOrders([]));
  }, []);

  return (
    <Card>
      <h1 className="text-2xl font-semibold">Online orders</h1>
      <div className="mt-4 flex flex-col gap-3">
        {orders.length === 0 ? (
          <p className="text-sm text-slate-500">No online orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/70 p-3">
              <div>
                <p className="text-sm font-semibold">Order #{order.id}</p>
                <p className="text-xs text-slate-500">{order.created_at || order.createdAt}</p>
              </div>
              <div className="flex items-center gap-3">
                {order.payment_status ? <Badge tone="neutral">{order.payment_status}</Badge> : null}
                <span className="text-sm font-semibold">NGN {(order.total_amount ?? order.total ?? 0).toLocaleString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
