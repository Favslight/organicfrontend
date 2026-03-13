"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { productService } from "@/lib/services/api";

export default function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    productService
      .get(id)
      .then((data) => {
        if (!active) return;
        setProduct(data ?? null);
      })
      .catch(() => {
        if (!active) return;
        setError("Unable to load product.");
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return { product, loading, error };
}
