"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { productService, restockService } from "@/lib/services/api";
import type { Product } from "@/lib/types";

export default function AdminRestockPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    productService.listAdmin().then(setProducts);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const parsedId = Number(productId);
    const payloadId = Number.isNaN(parsedId) ? productId : parsedId;
    await restockService.restock({ product_id: payloadId, quantity_added: Number(quantity) });
    setMessage("Restock recorded.");
    setQuantity("");
  };

  return (
    <Card>
      <h1 className="text-2xl font-semibold">Restock products</h1>
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <Select label="Product" value={productId} onChange={(event) => setProductId(event.target.value)} required>
          <option value="" disabled>
            Select a product
          </option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </Select>
        <Input
          label="Quantity added"
          type="number"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          required
        />
        <Button type="submit">Record restock</Button>
        {message ? <p className="text-sm text-moss">{message}</p> : null}
      </form>
    </Card>
  );
}
