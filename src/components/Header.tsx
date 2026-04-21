import { Link } from "@tanstack/react-router";
import { ShoppingCart, Pill } from "lucide-react";
import { useCart } from "@/lib/cart-store";

export function Header() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <Link to="/" className="group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[var(--shadow-soft)]">
            <Pill className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-foreground">MedSwift</span>
            <span className="hidden text-[11px] text-muted-foreground sm:block">
              Get medicines delivered in 60 minutes
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/medicines">Medicines</NavItem>
          <NavItem to="/track">Track Order</NavItem>
          <Link
            to="/medicines"
            className="relative ml-1 grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary transition hover:bg-primary hover:text-primary-foreground"
            aria-label="Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      activeOptions={{ exact: to === "/" }}
      activeProps={{ className: "text-primary bg-primary-soft" }}
      className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
    >
      {children}
    </Link>
  );
}
