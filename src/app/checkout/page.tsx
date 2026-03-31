"use client";

import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useCartStore } from "@/lib/stores/cartStore";
import { paymentService } from "@/lib/services/api";
import type { Invoice } from "@/lib/types";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal());
  const clear = useCartStore((state) => state.clear);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  const handlePay = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        items: items.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      };
      const response = await paymentService.initialize(payload);
      setInvoice(response);
      clear();
    } catch (err) {
      setError("Unable to initialize payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (invoice) {
    return (
      <PublicLayout>
        <ProtectedRoute role="CUSTOMER" redirectTo="/login">
          <section className="mx-auto w-full max-w-3xl px-6 py-12">
            <Card className="space-y-6">
              <div className="border-b pb-4">
                <h1 className="text-2xl font-semibold text-green-700">Payment Instructions</h1>
                <p className="mt-2 text-sm text-slate-600">
                  Your order has been created. Please complete the bank transfer to finalize your purchase.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-600">Order ID:</span>
                  <span className="font-medium">#{invoice.order_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Reference:</span>
                  <span className="font-mono font-medium">{invoice.reference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount:</span>
                  <span className="font-semibold">₦{invoice.total_amount.toLocaleString()}</span>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <h3 className="mb-3 font-semibold">Bank Transfer Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Bank Name:</span>
                    <span className="font-medium">{invoice.bank_details.bank_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Account Number:</span>
                    <span className="font-mono font-medium">{invoice.bank_details.account_number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Account Name:</span>
                    <span className="font-medium">{invoice.bank_details.account_name}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-amber-50 p-4">
                <p className="text-sm text-amber-800">
                  <strong>Important:</strong> Use <code className="rounded bg-amber-100 px-1">{invoice.reference}</code> as the payment description/narration when making the transfer.
                </p>
              </div>

              <p className="text-center text-sm text-slate-500">
                A copy of these instructions has been sent to your email. You will receive a confirmation once your payment is verified.
              </p>
            </Card>
          </section>
        </ProtectedRoute>
      </PublicLayout>
    );
  }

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
                {loading ? "Processing..." : "Generate Payment Instructions"}
              </Button>
            </Card>
          </div>
        </section>
      </ProtectedRoute>
    </PublicLayout>
  );
}
