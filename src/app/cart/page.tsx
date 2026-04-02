"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PublicLayout from "@/components/PublicLayout";
import CartItemRow from "@/components/CartItemRow";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useCartStore } from "@/lib/stores/cartStore";
import { useAuthStore } from "@/lib/stores/authStore";
import useAuthReady from "@/lib/hooks/useAuthReady";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal());
  const clear = useCartStore((state) => state.clear);
  const router = useRouter();
  const ready = useAuthReady();
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (!ready) return;
    if (!token) {
      router.replace("/login");
    }
  }, [ready, token, router]);

  if (!ready || !token) {
    return (
      <PublicLayout>
        <section className="mx-auto flex w-full max-w-5xl items-center justify-center px-6 py-12">
          <p className="text-slate-500">Please sign in to view your cart.</p>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <section className="mx-auto w-full max-w-5xl px-6 py-12">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-semibold">Your cart</h1>
          {items.length > 0 ? (
            <Button variant="ghost" onClick={clear}>
              Clear cart
            </Button>
          ) : null}
        </div>
        {items.length === 0 ? (
          <Card className="flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-slate-600">Your cart is empty.</p>
            <Button>
              <Link href="/products">Browse products</Link>
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
            <Card className="h-fit">
              <h2 className="text-lg font-semibold">Order summary</h2>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span>NGN {subtotal.toLocaleString()}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span>Delivery</span>
                <span>NGN 0</span>
              </div>
              <div className="mt-6 flex items-center justify-between text-base font-semibold">
                <span>Total</span>
                <span>NGN {subtotal.toLocaleString()}</span>
              </div>
              <Button className="mt-6 w-full">
                <Link href="/checkout">Proceed to checkout</Link>
              </Button>
            </Card>
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
