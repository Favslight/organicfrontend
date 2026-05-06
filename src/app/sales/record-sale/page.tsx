"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Badge from "@/components/ui/Badge";
import { orderService, productService } from "@/lib/services/api";
import type { Product } from "@/lib/types";

const DAILY_KEY = "organic_salesgirl_daily";

const getTodayStr = () => new Date().toISOString().split("T")[0];

const getDailyStats = () => {
  if (typeof window === "undefined") return { date: getTodayStr(), amount: 0, items: 0 };
  try {
    const raw = localStorage.getItem(DAILY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.date === getTodayStr()) return parsed;
    }
  } catch { /* ignore */ }
  return { date: getTodayStr(), amount: 0, items: 0 };
};

const saveDailyStats = (stats: { date: string; amount: number; items: number }) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DAILY_KEY, JSON.stringify(stats));
  } catch { /* ignore */ }
};

const tips = [
  "Confirm product variant before pricing.",
  "Add a gentle cleanser upsell when possible.",
  "Recommend the Glow Reset Kit for first-timers."
];

const recentActivity = [
  { time: "08:20", detail: "Glow Reset Kit x2" },
  { time: "09:05", detail: "Shea Butter Body Cream" },
  { time: "09:40", detail: "Vitamin C Serum x1" }
];

export default function SalesRecordPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [todayAmount, setTodayAmount] = useState(0);
  const [todayItems, setTodayItems] = useState(0);

  useEffect(() => {
    productService.listPublic().then(setProducts).catch(() => setProducts([]));
    const stats = getDailyStats();
    setTodayAmount(stats.amount);
    setTodayItems(stats.items);
  }, []);

  const selectedProduct = products.find((product) => String(product.id) === productId);

  const total = useMemo(() => {
    const qty = Number(quantity) || 0;
    const unit = Number(price) || 0;
    return qty * unit;
  }, [quantity, price]);

  const avgBasket = useMemo(() => {
    if (todayItems === 0) return 0;
    return Math.round(todayAmount / todayItems);
  }, [todayAmount, todayItems]);

  const quickStats = useMemo(
    () => [
      { label: "Today’s sales", value: `NGN ${todayAmount.toLocaleString()}` },
      { label: "Items sold", value: String(todayItems) },
      { label: "Avg basket", value: `NGN ${avgBasket.toLocaleString()}` }
    ],
    [todayAmount, todayItems, avgBasket]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const parsedId = Number(productId);
    const payloadId = Number.isNaN(parsedId) ? productId : parsedId;
    const qty = Number(quantity) || 0;
    const unit = Number(price) || 0;
    const saleTotal = qty * unit;
    await orderService.recordPhysicalSale({
      productId: payloadId,
      quantity: qty,
      price: unit
    });
    const nextStats = {
      date: getTodayStr(),
      amount: todayAmount + saleTotal,
      items: todayItems + qty
    };
    setTodayAmount(nextStats.amount);
    setTodayItems(nextStats.items);
    saveDailyStats(nextStats);
    setMessage("Sale recorded.");
    setQuantity("1");
    setPrice("");
  };

  return (
    <div className="flex flex-col gap-6">
      <Card className="bg-white/90">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Sales girl desk</p>
            <h1 className="text-2xl font-semibold">Record a physical sale</h1>
            <p className="text-sm text-slate-600">Fast checkout for walk-in skincare purchases.</p>
          </div>
          <Badge tone="success">Live shift</Badge>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {quickStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-mint/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
              <p className="mt-2 text-lg font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <h2 className="text-lg font-semibold">Sale details</h2>
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <Select label="Product" value={productId} onChange={(event) => setProductId(event.target.value)} required>
              <option value="" disabled>
                Select product
              </option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </Select>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                required
              />
              <Input
                label="Price"
                type="number"
                min="0"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>
            <Card className="bg-white/70">
              <p className="text-xs uppercase text-slate-500">Total</p>
              <p className="text-2xl font-semibold">NGN {total.toLocaleString()}</p>
              {selectedProduct ? (
                <p className="mt-1 text-xs text-slate-500">Selected: {selectedProduct.name}</p>
              ) : null}
            </Card>
            <Button type="submit">Record sale</Button>
            {message ? <p className="text-sm text-moss">{message}</p> : null}
          </form>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="bg-white/90">
            <h3 className="text-sm font-semibold">Quick tips</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600">
              {tips.map((tip) => (
                <p key={tip}>• {tip}</p>
              ))}
            </div>
          </Card>
          <Card className="bg-white/90">
            <h3 className="text-sm font-semibold">Recent activity</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600">
              {recentActivity.map((item) => (
                <div key={item.time} className="flex items-center justify-between">
                  <span>{item.detail}</span>
                  <span className="text-xs text-slate-400">{item.time}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="bg-white/90">
            <h3 className="text-sm font-semibold">Shift focus</h3>
            <p className="mt-2 text-sm text-slate-600">
              Highlight brightening serums and hydrating oils for walk-in clients today.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
