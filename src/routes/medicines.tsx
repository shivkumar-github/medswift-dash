import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Check, Pill, Search } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartSummary } from "@/components/CartSummary";
import { Button } from "@/components/ui/button";
import { medicines, type Medicine } from "@/lib/medicines";
import { useCart } from "@/lib/cart-store";
import { toast } from "sonner";

export const Route = createFileRoute("/medicines")({
  head: () => ({
    meta: [
      { title: "Browse Medicines — MedSwift" },
      {
        name: "description",
        content:
          "Browse OTC medicines and essentials with live stock from local pharmacies on MedSwift.",
      },
      { property: "og:title", content: "Browse Medicines — MedSwift" },
      {
        property: "og:description",
        content: "Live stock from nearby pharmacies. Add to cart and get it delivered fast.",
      },
    ],
  }),
  component: MedicinesPage,
});

function MedicinesPage() {
  const [query, setQuery] = useState("");
  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Browse Medicines</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              From your trusted neighbourhood pharmacies.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicines..."
              className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none ring-primary/30 transition focus:ring-2"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((m) => (
              <MedicineCard key={m.id} m={m} />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full rounded-xl bg-muted/50 py-10 text-center text-sm text-muted-foreground">
                No medicines match "{query}"
              </p>
            )}
          </div>

          <CartSummary />
        </div>
      </section>

      <Footer />
    </div>
  );
}

function MedicineCard({ m }: { m: Medicine }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const lowStock = m.stock <= 10;

  const handleAdd = () => {
    add(m);
    setAdded(true);
    toast.success(`${m.name} added to cart`);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]">
      <div className="mb-4 flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
          <Pill className="h-6 w-6" />
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            lowStock
              ? "bg-[oklch(0.96_0.08_75)] text-[oklch(0.45_0.15_60)]"
              : "bg-primary-soft text-primary"
          }`}
        >
          {lowStock ? `Low Stock · ${m.stock}` : `In Stock · ${m.stock}`}
        </span>
      </div>

      <h3 className="text-base font-semibold">{m.name}</h3>
      <p className="mt-1.5 line-clamp-3 flex-1 text-sm text-muted-foreground">
        {m.description}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-foreground">₹{m.price}</span>
        <Button
          size="sm"
          onClick={handleAdd}
          className="rounded-full"
          variant={added ? "secondary" : "default"}
        >
          {added ? (
            <>
              <Check className="mr-1 h-4 w-4" /> Added
            </>
          ) : (
            <>
              <Plus className="mr-1 h-4 w-4" /> Add to Cart
            </>
          )}
        </Button>
      </div>
    </article>
  );
}
