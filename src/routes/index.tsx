import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, Pill, Truck, ShieldCheck, Stethoscope, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MedSwift — Your Hyperlocal Health Hub" },
      {
        name: "description",
        content:
          "Order medicines from trusted local pharmacies with delivery in 60 minutes. Upload prescriptions or browse OTC medicines on MedSwift.",
      },
      { property: "og:title", content: "MedSwift — Medicines delivered in 60 minutes" },
      {
        property: "og:description",
        content: "Hyperlocal pharmacy delivery. Verified by pharmacists.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
              <Truck className="h-3.5 w-3.5" /> Delivery in 60 minutes
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Your Medicines,
              <br />
              <span className="text-primary">Delivered Fast</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
              Upload prescriptions or order OTC medicines from nearby pharmacies — all
              verified, all on time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full">
                <Upload className="mr-2 h-4 w-4" /> Upload Prescription
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-background">
                <Link to="/medicines">
                  <Pill className="mr-2 h-4 w-4" /> Browse Medicines
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute right-0 top-1/2 -translate-y-1/2">
              <div className="relative h-80 w-80">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute left-8 top-8 rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)]">
                  <Pill className="h-10 w-10 text-primary" />
                  <p className="mt-3 text-sm font-semibold">Crocin 500mg</p>
                  <p className="text-xs text-muted-foreground">In stock · ₹50</p>
                </div>
                <div className="absolute bottom-6 right-2 rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)]">
                  <Truck className="h-10 w-10" style={{ color: "var(--accent-blue)" }} />
                  <p className="mt-3 text-sm font-semibold">Out for delivery</p>
                  <p className="text-xs text-muted-foreground">Arrives in 18 mins</p>
                </div>
                <div className="absolute right-20 top-2 rounded-2xl bg-primary p-4 text-primary-foreground shadow-[var(--shadow-soft)]">
                  <ShieldCheck className="h-7 w-7" />
                  <p className="mt-2 text-xs font-semibold">Pharmacist verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Why MedSwift?</h2>
          <p className="mt-2 text-muted-foreground">Built for your neighbourhood, trusted by thousands.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <Feature
            icon={<Truck className="h-6 w-6" />}
            title="Fast Delivery"
            desc="Get medicines at your doorstep within 60 minutes from nearby pharmacies."
          />
          <Feature
            icon={<ShieldCheck className="h-6 w-6" />}
            title="Trusted Local Pharmacies"
            desc="Sourced only from licensed, verified pharmacies in your area."
          />
          <Feature
            icon={<Stethoscope className="h-6 w-6" />}
            title="Pharmacist Verified"
            desc="Every order is reviewed by a certified pharmacist before dispatch."
          />
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="ghost" className="rounded-full">
            <Link to="/medicines">
              Start browsing medicines <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
