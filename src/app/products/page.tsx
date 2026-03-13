"use client";

import PublicLayout from "@/components/PublicLayout";
import ProductCard from "@/components/ProductCard";
import useProducts from "@/lib/hooks/useProducts";

export default function ProductsPage() {
  const { products, loading, error } = useProducts();

  return (
    <PublicLayout>
      <section className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.2em] text-moss">Skincare</p>
          <h1 className="text-3xl font-semibold">Organic skincare essentials</h1>
          <p className="text-sm text-slate-600">Clean, plant-powered care for every routine.</p>
        </div>
        {loading ? (
          <p className="text-sm text-slate-500">Loading products...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
