"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { productService } from "@/lib/services/api";

export default function AdminCreateProductPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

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

    await productService.create(formData);
    setLoading(false);
    router.push("/admin/products");
  };

  return (
    <Card>
      <h1 className="text-2xl font-semibold">Create product</h1>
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
          {loading ? "Saving..." : "Save product"}
        </Button>
      </form>
    </Card>
  );
}
