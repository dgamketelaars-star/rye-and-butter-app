import { useMemo, useState } from "react";
import { Search, ShoppingBag, X } from "lucide-react";
import chef from "@/assets/chef-welcome.webp";
import Qty from "@/components/Qty";
import CartSheet from "@/components/CartSheet";
import { cn } from "@/lib/utils";
import { BAKERY, categories, CUSTOMER, euro, products, type CategoryId } from "@/data/menu";

const normalise = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const pickupTime = () => {
  const d = new Date(Date.now() + 20 * 60000);
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
};

const App = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState<{ number: string; pickup: string } | null>(null);

  const setQty = (id: string, qty: number) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0);

  const visible = useMemo(() => {
    const q = normalise(query.trim());
    return products.filter(
      (p) => (!category || p.category === category) && (!q || normalise(`${p.name} ${p.description}`).includes(q)),
    );
  }, [query, category]);

  const activeName = categories.find((c) => c.id === category)?.name;

  const place = () => setOrder({ number: `#${Math.floor(1000 + Math.random() * 9000)}`, pickup: pickupTime() });
  const done = () => {
    setCart({});
    setOrder(null);
    setOpen(false);
  };

  return (
    <div className="mx-auto min-h-svh max-w-md bg-background pb-28 shadow-[0_0_60px_rgba(0,0,0,0.06)]">
      <a href="#menu" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-accent px-4 py-3 font-semibold text-accent-foreground transition-transform focus:translate-y-0">
        Skip to menu
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 px-5 pb-3 pt-3">
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold tracking-tight">{BAKERY}</p>
          <button id="basket-button" type="button" onClick={() => setOpen(true)} className="icon-btn relative -mr-2 hover:bg-surface" aria-label={`Open basket, ${count} item${count === 1 ? "" : "s"}`}>
            <ShoppingBag size={22} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground tabular-nums">{count}</span>
            )}
          </button>
        </div>
        <div className="relative mt-2">
          <label htmlFor="search" className="sr-only">Search the menu</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} aria-hidden="true" />
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bread, pastries…"
            className="h-12 w-full rounded-full border border-border bg-surface pl-11 pr-11 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="icon-btn absolute right-0.5 top-1/2 -translate-y-1/2" aria-label="Clear search">
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      <main id="menu" className="px-5">
        <section className="mt-5 flex items-center justify-between overflow-hidden rounded-3xl bg-primary pl-5" aria-label="Welcome">
          <div className="py-5">
            <h1 className="text-xl font-semibold leading-snug">
              Nice to see you again, <span className="block text-3xl font-bold">{CUSTOMER}</span>
            </h1>
            <p className="mt-2 text-sm">Fresh from the oven since 6&nbsp;am.</p>
          </div>
          <img src={chef} alt="" width={140} height={140} className="h-36 w-36 self-end object-contain object-bottom" />
        </section>

        <section className="mt-8" aria-labelledby="cat-title">
          <h2 id="cat-title" className="text-xl font-bold">What would you like today?</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {categories.map((c) => {
              const on = category === c.id;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setCategory(on ? null : c.id)}
                    aria-pressed={on}
                    className={cn("group relative block w-full overflow-hidden rounded-2xl border-2 text-left transition-colors", on ? "border-accent" : "border-transparent")}
                  >
                    <img src={c.image} alt="" width={400} height={400} className="h-28 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-2.5 left-3 font-semibold text-white">{c.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="list-title">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="list-title" className="text-xl font-bold">
              {activeName ?? "Baked fresh today"}
            </h2>
            {(category || query) && (
              <button type="button" onClick={() => { setCategory(null); setQuery(""); }} className="-mr-2 min-h-11 px-2 text-sm font-semibold text-accent">
                Show everything
              </button>
            )}
          </div>
          <p className="sr-only" aria-live="polite">{visible.length} products shown</p>

          {visible.length === 0 ? (
            <div className="mt-6 rounded-2xl bg-surface p-6 text-center">
              <p className="font-semibold">Nothing matches “{query}”{activeName ? ` in ${activeName}` : ""}.</p>
              <p className="mt-1 text-sm text-muted-foreground">Try another word, or browse all categories.</p>
            </div>
          ) : (
            <ul className="mt-2 divide-y divide-border">
              {visible.map((p) => (
                <li key={p.id} className="flex items-center gap-4 py-4">
                  <img src={p.image} alt="" loading="lazy" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{p.description}</p>
                    <p className="mt-1 font-bold tabular-nums">{euro(p.price)}</p>
                  </div>
                  <Qty name={p.name} qty={cart[p.id] ?? 0} onChange={(q) => setQty(p.id, q)} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="mt-10 pb-4 text-center text-xs text-muted-foreground">Portfolio project · {BAKERY} is a fictional bakery</p>
      </main>

      {count > 0 && !open && (
        <div className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md px-5 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => setOpen(true)} className="btn-accent fade-in w-full justify-between shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
            <span>View basket · {count} item{count === 1 ? "" : "s"}</span>
            <span className="tabular-nums">{euro(total)}</span>
          </button>
        </div>
      )}

      <CartSheet open={open} onOpenChange={(o) => (o ? setOpen(true) : order ? done() : setOpen(false))} cart={cart} setQty={setQty} order={order} onPlace={place} onDone={done} />
    </div>
  );
};

export default App;
