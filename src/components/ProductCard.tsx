"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { useCartStore } from "@/lib/stores/cartStore";
import { useAuthStore } from "@/lib/stores/authStore";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const token = useAuthStore((state) => state.token);
  const router = useRouter();
  const stockQty = product.stock ?? product.stock_quantity ?? 0;
  const inStock = product.inStock ?? stockQty > 0;
  const imageSrc = product.imageUrl || product.image_url || "/placeholder.svg";
  const price = Number(product.price) || 0;

  const handleAddToCart = () => {
    if (!token) {
      router.push("/login");
      return;
    }
    addItem(product);
  };

  return (
    <div className="flex h-full flex-col rounded-3xl border border-white/60 bg-white/90 p-4 shadow-soft">
      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-sand">
        <Image src={imageSrc} alt={product.name} fill className="object-cover" />
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-2">
        <Link href={`/products/${product.id}`} className="text-lg font-semibold">
          {product.name}
        </Link>
        <p className="text-sm text-slate-600">{product.description || "Fresh organic produce."}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">NGN {price.toLocaleString()}</span>
          <Badge tone={inStock ? "success" : "danger"}>{inStock ? "In stock" : "Out of stock"}</Badge>
        </div>
        <Button disabled={!inStock} onClick={handleAddToCart} className="mt-2">
          Add to cart
        </Button>
      </div>
    </div>
  );
}
