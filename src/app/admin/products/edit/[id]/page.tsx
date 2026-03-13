"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { productService } from "@/lib/services/api";

export default function AdminEditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = Array.isArray(params?.id) ? params?.id[0] : (params?.id as string);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!productId) return;
    productService.get(productId).then((product) => {
      setName(product.name);
      setDescription(product.description || "");
      setPrice(product.price.toString());
      const stockValue = product.stock ?? product.stock_quantity ?? 0;
      setStock(stockValue.toString());
    });
  }, [productId]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("stock_quantity", stock);
    if (image) {
      formData.append("image", image);
    }

    await productService.update(productId, formData);
    setLoading(false);
    router.push("/admin/products");
  };

  return (
    <Card>
      <h1 className="text-2xl font-semibold">Edit product</h1>
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input label="Product name" value={name} onChange={(event) => setName(event.target.value)} required />
        <Input
          label="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
        <Input label="Price" type="number" value={price} onChange={(event) => setPrice(event.target.value)} required />
        <Input label="Stock" type="number" value={stock} onChange={(event) => setStock(event.target.value)} required />
        <Input
          label="Product image"
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files?.[0] || null)}
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Update product"}
        </Button>
      </form>
    </Card>
  );
}
