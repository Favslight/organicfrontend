"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { orderService, paymentService } from "@/lib/services/api";
import type { Order } from "@/lib/types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [verifyingId, setVerifyingId] = useState<string | number | null>(null);
  const [rejectingId, setRejectingId] = useState<string | number | null>(null);
  const [rejectReason, setRejectReason] = useState<string>("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.onlineOrders();
      setOrders(data);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (orderId: string | number) => {
    setVerifyingId(orderId);
    try {
      await paymentService.verify(orderId);
      await loadOrders();
    } catch (err) {
      alert("Failed to verify payment. Please try again.");
    } finally {
      setVerifyingId(null);
    }
  };

  const handleReject = async (orderId: string | number) => {
    const reason = rejectReason.trim() || undefined;
    setRejectingId(orderId);
    try {
      await paymentService.reject(orderId, reason);
      setRejectReason("");
      await loadOrders();
    } catch (err) {
      alert("Failed to reject payment. Please try again.");
    } finally {
      setRejectingId(null);
    }
  };

  const canActOnOrder = (order: Order) => {
    return order.payment_status !== "paid" && order.payment_status !== "rejected";
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Online Orders</h1>
        <Button variant="outline" onClick={loadOrders} disabled={loading} className="px-4 py-1.5 text-xs">
          {loading ? "Loading..." : "Refresh"}
        </Button>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {orders.length === 0 ? (
          <p className="text-sm text-slate-500">No online orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="rounded-2xl bg-white/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">Order #{order.id}</p>
                  <p className="text-xs text-slate-500">{order.customer_name}</p>
                  <p className="text-xs text-slate-500">{order.customer_email}</p>
                  <p className="text-xs text-slate-500">{order.created_at || order.createdAt}</p>
                </div>
                <div className="flex items-center gap-3">
                  {order.payment_status ? (
                    <Badge
                      tone={
                        order.payment_status === "paid"
                          ? "success"
                          : order.payment_status === "rejected"
                            ? "danger"
                            : "neutral"
                      }
                    >
                      {order.payment_status}
                    </Badge>
                  ) : null}
                  <span className="text-sm font-semibold">
                    NGN {(order.total_amount ?? order.total ?? 0).toLocaleString()}
                  </span>
                </div>
              </div>

              {order.items && order.items.length > 0 && (
                <div className="mt-3 border-t pt-3">
                  <p className="text-xs font-semibold text-slate-600">Items:</p>
                  <ul className="mt-1 space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="text-xs text-slate-500">
                        {item.product_name || `Product #${item.product_id}`} x {item.quantity} @ NGN{" "}
                        {item.price.toLocaleString()}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {order.payment_reference && (
                <div className="mt-2 text-xs text-slate-500">
                  Reference:{" "}
                  <code className="rounded bg-slate-200 px-1">{order.payment_reference}</code>
                </div>
              )}

              {order.verified_by_name && (
                <div className="mt-1 text-xs text-slate-500">
                  Verified by: {order.verified_by_name}{" "}
                  {order.verified_at ? `on ${new Date(order.verified_at).toLocaleDateString()}` : ""}
                </div>
              )}

              {canActOnOrder(order) && (
                <div className="mt-4 space-y-3 border-t pt-3">
                  <div className="flex gap-2">
                    <Button
                      className="px-3 py-1.5 text-xs"
                      onClick={() => handleVerify(order.id)}
                      disabled={verifyingId === order.id}
                    >
                      {verifyingId === order.id ? "Verifying..." : "Verify Payment"}
                    </Button>
                    <Button
                      className="px-3 py-1.5 text-xs"
                      variant="danger"
                      onClick={() => setRejectingId(rejectingId === order.id ? null : order.id)}
                      disabled={rejectingId === order.id}
                    >
                      {rejectingId === order.id ? "Rejecting..." : "Reject"}
                    </Button>
                  </div>

                  {rejectingId === order.id && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Reason for rejection (optional)"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="w-full rounded-lg border px-3 py-2 text-sm"
                      />
                      <div className="flex gap-2">
                        <Button className="px-3 py-1.5 text-xs" variant="outline" onClick={() => handleReject(order.id)}>
                          Confirm Reject
                        </Button>
                        <Button
                          className="px-3 py-1.5 text-xs"
                          variant="outline"
                          onClick={() => {
                            setRejectingId(null);
                            setRejectReason("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
