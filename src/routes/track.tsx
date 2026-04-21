import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, ClipboardCheck, ShieldCheck, Package, Truck, Home, RotateCcw } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Order — MedSwift" },
      {
        name: "description",
        content: "Live order tracking for your MedSwift medicine delivery.",
      },
      { property: "og:title", content: "Track Order — MedSwift" },
      {
        property: "og:description",
        content: "Follow your medicine order from pharmacy to your doorstep.",
      },
    ],
  }),
  component: TrackPage,
});

const STEPS = [
  { label: "Order Confirmed", icon: ClipboardCheck, message: "We've received your order." },
  { label: "Verified by Pharmacist", icon: ShieldCheck, message: "A licensed pharmacist has verified your prescription." },
  { label: "Packed by Pharmacy", icon: Package, message: "Your medicines are being packed." },
  { label: "Out for Delivery", icon: Truck, message: "Your order is being delivered by a MedSwift partner." },
  { label: "Delivered", icon: Home, message: "Order delivered. Stay healthy! 🌿" },
];

function TrackPage() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length - 1) return;
    const t = setTimeout(() => setStep((s) => s + 1), 2200);
    return () => clearTimeout(t);
  }, [step]);

  const current = STEPS[step];
  const isDone = step === STEPS.length - 1;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Track Your Order</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Order #MS{Math.floor(10000 + Math.random() * 89999)}
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-10">
          {/* Status banner */}
          <div
            className="mb-10 rounded-2xl px-5 py-4 text-center"
            style={{ background: "var(--gradient-hero)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {isDone ? "Completed" : "Current status"}
            </p>
            <p className="mt-1 text-lg font-bold text-foreground">{current.label}</p>
            <p className="mt-1 text-sm text-muted-foreground">{current.message}</p>
          </div>

          {/* Vertical timeline */}
          <ol className="relative space-y-6 border-l-2 border-dashed border-border pl-8">
            {STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step;
              const Icon = s.icon;
              return (
                <li key={s.label} className="relative">
                  <span
                    className={`absolute -left-[42px] grid h-10 w-10 place-items-center rounded-full border-2 transition-all duration-500 ${
                      done
                        ? "border-primary bg-primary text-primary-foreground"
                        : active
                          ? "scale-110 border-primary bg-primary-soft text-primary shadow-[var(--shadow-soft)]"
                          : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {done ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    {active && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
                    )}
                  </span>

                  <div className={`pb-1 transition ${active ? "translate-x-1" : ""}`}>
                    <p
                      className={`text-base font-semibold ${
                        done || active ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {s.label}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{s.message}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => setStep(0)}
              disabled={step === 0}
            >
              <RotateCcw className="mr-2 h-4 w-4" /> Replay
            </Button>
            <Button asChild className="rounded-full">
              <Link to="/medicines">Order More Medicines</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
