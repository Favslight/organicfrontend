"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { productService } from "@/lib/services/api";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService
      .listAdmin()
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string | number) => {
    await productService.remove(id);
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Button>
          <Link href="/admin/products/create">Add product</Link>
        </Button>
      </div>
      <Card>
        {loading ? (
          <p className="text-sm text-slate-500">Loading products...</p>
        ) : (
          <div className="flex flex-col gap-3">
            {products.map((product) => {
              const stockQty = product.stock ?? product.stock_quantity ?? 0;
              const inStock = product.inStock ?? stockQty > 0;
              return (
                <div
                  key={product.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/70 p-3"
                >
                  <div>
                    <p className="text-sm font-semibold">{product.name}</p>
                    <p className="text-xs text-slate-500">NGN {product.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone={inStock ? "success" : "danger"}>{inStock ? "In stock" : "Out of stock"}</Badge>
                    <Button variant="outline">
                      <Link href={`/admin/products/edit/${product.id}`}>Edit</Link>
                    </Button>
                    <Button variant="ghost" onClick={() => handleDelete(product.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

