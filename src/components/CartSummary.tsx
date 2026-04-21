import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { DELIVERY_FEE } from "@/lib/medicines";
import { Button } from "@/components/ui/button";

export function CartSummary() {
  const { items, subtotal, add, remove, clear } = useCart();
  const total = items.length > 0 ? subtotal + DELIVERY_FEE : 0;

  return (
    <aside className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
      <div className="mb-4 flex items-center gap-2">
        <ShoppingBag className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold">Your Cart</h2>
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl bg-muted/60 px-4 py-6 text-center text-sm text-muted-foreground">
          Your cart is empty. Add medicines to get started.
        </p>
      ) : (
        <>
          <ul className="space-y-3">
            {items.map((i) => (
              <li
                key={i.id}
                className="flex items-start justify-between gap-3 rounded-xl bg-muted/40 p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{i.name}</p>
                  <p className="text-xs text-muted-foreground">₹{i.price} × {i.qty}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => remove(i.id)}
                    className="grid h-7 w-7 place-items-center rounded-md border border-border bg-background hover:bg-muted"
                    aria-label="Decrease"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{i.qty}</span>
                  <button
                    onClick={() => add(i)}
                    disabled={i.qty >= i.stock}
                    className="grid h-7 w-7 place-items-center rounded-md border border-border bg-background hover:bg-muted disabled:opacity-40"
                    aria-label="Increase"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <Row label="Subtotal" value={`₹${subtotal}`} />
            <Row label="Delivery Fee" value={`₹${DELIVERY_FEE}`} />
            <div className="mt-2 flex justify-between border-t border-dashed border-border pt-2 text-base font-bold">
              <span>Total</span>
              <span className="text-primary">₹{total}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Button asChild className="w-full rounded-xl">
              <Link to="/track">Place Order</Link>
            </Button>
            <button
              onClick={clear}
              className="inline-flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear cart
            </button>
          </div>
        </>
      )}
    </aside>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}
