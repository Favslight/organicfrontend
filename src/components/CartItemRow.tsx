"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import type { CartItem } from "@/lib/types";
import { useCartStore } from "@/lib/stores/cartStore";

export default function CartItemRow({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const imageSrc = item.imageUrl || item.image_url || "/placeholder.svg";
  const price = Number(item.price) || 0;

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm md:flex-row md:items-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-sand">
        <Image src={imageSrc} alt={item.name} fill className="object-cover" />
      </div>
      <div className="flex-1">
        <p className="text-lg font-semibold">{item.name}</p>
        <p className="text-sm text-slate-600">NGN {price.toLocaleString()}</p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
          -
        </Button>
        <span className="min-w-[32px] text-center text-sm font-semibold">{item.quantity}</span>
        <Button variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
          +
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold">NGN {(price * item.quantity).toLocaleString()}</span>
        <Button variant="ghost" onClick={() => removeItem(item.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}
