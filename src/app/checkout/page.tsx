"use client";

import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useCartStore } from "@/lib/stores/cartStore";
import { paymentService } from "@/lib/services/api";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal());
  const clear = useCartStore((state) => state.clear);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePay = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        items: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
        total: subtotal
      };
      const response = await paymentService.initialize(payload);
      const authorizationUrl =
        response?.authorization_url || response?.data?.authorization_url || response?.data?.data?.authorization_url;
      if (authorizationUrl) {
        clear();
        window.location.href = authorizationUrl;
      } else {
        setError("Unable to initialize payment.");
      }
    } catch (err) {
      setError("Unable to initialize payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <ProtectedRoute role="CUSTOMER" redirectTo="/login">
        <section className="mx-auto w-full max-w-5xl px-6 py-12">
          <h1 className="text-3xl font-semibold">Checkout</h1>
          <div className="mt-8 grid gap-6 md:grid-cols-[2fr_1fr]">
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <Card key={item.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-500">Qty {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold">NGN {(item.price * item.quantity).toLocaleString()}</p>
                </Card>
              ))}
              {items.length === 0 ? <p className="text-sm text-slate-500">Your cart is empty.</p> : null}
            </div>
            <Card className="h-fit">
              <h2 className="text-lg font-semibold">Payment</h2>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span>Total</span>
                <span>NGN {subtotal.toLocaleString()}</span>
              </div>
              {error ? <p className="mt-3 text-xs text-red-500">{error}</p> : null}
              <Button className="mt-6 w-full" onClick={handlePay} disabled={loading || items.length === 0}>
                {loading ? "Redirecting..." : "Pay Now"}
              </Button>
            </Card>
          </div>
        </section>
      </ProtectedRoute>
    </PublicLayout>
  );
}
