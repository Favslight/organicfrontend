"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import PublicLayout from "@/components/PublicLayout";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import useProduct from "@/lib/hooks/useProduct";
import { useCartStore } from "@/lib/stores/cartStore";

export default function SingleProductPage() {
  const params = useParams();
  const productId = Array.isArray(params?.id) ? params?.id[0] : (params?.id as string);
  const { product, loading, error } = useProduct(productId);
  const addItem = useCartStore((state) => state.addItem);
  const stockQty = product?.stock ?? product?.stock_quantity ?? 0;
  const inStock = product?.inStock ?? stockQty > 0;
  const imageSrc = product?.imageUrl || product?.image_url || "/placeholder.svg";
  const price = Number(product?.price) || 0;

  return (
    <PublicLayout>
      <section className="mx-auto w-full max-w-5xl px-6 py-12">
        {loading ? (
          <p className="text-sm text-slate-500">Loading product...</p>
        ) : error || !product ? (
          <p className="text-sm text-red-500">{error || "Product not found."}</p>
        ) : (
          <div className="grid gap-10 md:grid-cols-2">
            <div className="relative h-80 overflow-hidden rounded-3xl bg-sand">
              <Image src={imageSrc} alt={product.name} fill className="object-cover" />
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm uppercase tracking-[0.2em] text-moss">Organic skincare</p>
              <h1 className="text-3xl font-semibold">{product.name}</h1>
              <p className="text-base text-slate-600">
                {product.description || "Skin-loving ingredients designed for daily glow and balance."}
              </p>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-semibold">NGN {price.toLocaleString()}</span>
                <Badge tone={inStock ? "success" : "danger"}>{inStock ? "In stock" : "Out of stock"}</Badge>
              </div>
              <Button disabled={!inStock} onClick={() => addItem(product)}>
                Add to cart
              </Button>
            </div>
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
