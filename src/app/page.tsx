"use client";

import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import useProducts from "@/lib/hooks/useProducts";

const categories = ["Cleansers", "Serums", "Body Oils", "Face Masks", "Butters", "Toners"];

const steps = [
  {
    title: "Choose your ritual",
    description: "Build a routine from organic cleansers, serums, and moisture locks."
  },
  {
    title: "We curate with care",
    description: "Each order is hand-packed with freshness and purity in mind."
  },
  {
    title: "Glow, delivered",
    description: "Fast delivery so your skin never waits for the essentials."
  }
];

const highlights = [
  { label: "Skincare routines", value: "120+" },
  { label: "Happy glow clients", value: "9.4k" },
  { label: "Avg rating", value: "4.9" }
];

export default function HomePage() {
  const { products, loading, error } = useProducts();
  const featured = Array.isArray(products) ? products.slice(0, 4) : [];

  return (
    <PublicLayout>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-6">
          <Badge tone="success" className="w-fit">
            Organic Skincare
          </Badge>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            Glow-ready organic skincare crafted for your daily ritual.
          </h1>
          <p className="text-base text-slate-600">
            Shop plant-powered skincare, body oils, and soothing treatments designed for radiant, balanced skin.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button>
              <Link href="/products">Shop the collection</Link>
            </Button>
            <Button variant="outline">
              <Link href="/signup">Create account</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex flex-1">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-mint blur-2xl" />
          <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-clay blur-2xl" />
          <div className="grid w-full gap-4 md:grid-cols-2">
            <Card className="bg-white/90">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Featured ritual</p>
              <p className="mt-2 text-lg font-semibold">Glow Reset Kit</p>
              <p className="mt-1 text-sm text-slate-600">Vitamin C serum, oat cleanser, shea butter.</p>
            </Card>
            <Card className="bg-white/90">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Top rated</p>
              <p className="mt-2 text-lg font-semibold">Coconut Body Oil</p>
              <p className="mt-1 text-sm text-slate-600">Softens, seals, and smells amazing.</p>
            </Card>
            <Card className="bg-white/90 md:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Delivery slots</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <span className="rounded-full bg-mint px-4 py-2 text-xs font-semibold text-moss">9am - 12pm</span>
                <span className="rounded-full bg-mint px-4 py-2 text-xs font-semibold text-moss">12pm - 3pm</span>
                <span className="rounded-full bg-mint px-4 py-2 text-xs font-semibold text-moss">3pm - 6pm</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.label} className="bg-white/90 text-center">
              <p className="text-2xl font-semibold">{item.value}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured products</h2>
          <Link href="/products" className="text-sm font-semibold text-moss">
            View all
          </Link>
        </div>
        {loading ? (
          <p className="text-sm text-slate-500">Loading products...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={step.title} className="bg-white/90">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Step {index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <Card className="flex flex-col gap-6 bg-mint md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-moss">Newsletter</p>
            <h3 className="mt-2 text-2xl font-semibold">Get weekly skin rituals and organic drops.</h3>
            <p className="mt-2 text-sm text-slate-600">Join 4,000+ shoppers building glow-forward routines.</p>
          </div>
          <Button>
            <Link href="/signup">Join the community</Link>
          </Button>
        </Card>
      </section>
    </PublicLayout>
  );
}
