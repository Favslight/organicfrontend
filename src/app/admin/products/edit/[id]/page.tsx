"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { productService } from "@/lib/services/api";
import { uploadImageToCloudinary } from "@/lib/config/cloudinary";

export default function AdminEditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = Array.isArray(params?.id) ? params?.id[0] : (params?.id as string);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!productId) return;
    productService.get(productId).then((product) => {
      setName(product.name);
      setDescription(product.description || "");
      setPrice(product.price.toString());
      const stockValue = product.stock ?? product.stock_quantity ?? 0;
      setStock(stockValue.toString());
      if (product.image_url || product.imageUrl) {
        setImageUrl(product.image_url || product.imageUrl || null);
      }
    });
  }, [productId]);

  const handleImageChange = async (file: File | null) => {
    if (!file) return;

    // Show preview immediately
    setPreviewUrl(URL.createObjectURL(file));
    setUploading(true);

    try {
      const { image_url } = await uploadImageToCloudinary(file);
      setImageUrl(image_url);
    } catch (error) {
      alert("Failed to upload image");
      setPreviewUrl(null);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const payload = {
      name,
      description,
      price: Number(price),
      stock_quantity: Number(stock),
      image_url: imageUrl || undefined
    };

    await productService.update(productId, payload);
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

        <div className="space-y-2">
          <label className="text-sm font-medium">Product image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleImageChange(event.target.files?.[0] || null)}
            className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-slate-800"
          />
          {uploading && <p className="text-xs text-slate-500">Uploading image...</p>}
        </div>

        {(previewUrl || imageUrl) && (
          <div className="space-y-2">
            <p className="text-sm font-medium">{previewUrl ? "New Image Preview" : "Current Image"}</p>
            <img
              src={previewUrl || imageUrl || ""}
              alt="Product"
              className="h-40 w-40 rounded-lg object-cover"
            />
          </div>
        )}

        {imageUrl && previewUrl && (
          <p className="text-sm text-green-600">New image uploaded to Cloudinary</p>
        )}

        <Button type="submit" disabled={loading || uploading}>
          {loading ? "Saving..." : "Update product"}
        </Button>
      </form>
    </Card>
  );
}
