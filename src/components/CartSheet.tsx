import * as Dialog from "@radix-ui/react-dialog";
import { Check, X } from "lucide-react";
import Qty from "@/components/Qty";
import { euro, products } from "@/data/menu";

type Props = {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  cart: Record<string, number>;
  setQty: (id: string, qty: number) => void;
  order: { number: string; pickup: string } | null;
  onPlace: () => void;
  onDone: () => void;
};

const CartSheet = ({ open, onOpenChange, cart, setQty, order, onPlace, onDone }: Props) => {
  const lines = products.filter((p) => cart[p.id]);
  const total = lines.reduce((s, p) => s + p.price * cart[p.id], 0);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fade-in fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            document.getElementById("basket-button")?.focus();
          }}
          className="sheet-in fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85svh] w-full max-w-md flex-col rounded-t-3xl bg-background pb-[env(safe-area-inset-bottom)] outline-none"
        >
          <div className="flex items-center justify-between px-5 pb-2 pt-4">
            <Dialog.Title className="text-xl font-bold">{order ? "Order placed" : "Your basket"}</Dialog.Title>
            <Dialog.Close className="icon-btn -mr-2 hover:bg-surface" aria-label="Close basket">
              <X size={22} aria-hidden="true" />
            </Dialog.Close>
          </div>

          {order ? (
            <div className="px-5 pb-6">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground">
                <Check size={24} aria-hidden="true" />
              </div>
              <p className="mt-4 text-lg font-semibold">Order {order.number} is being prepared.</p>
              <p className="mt-1 text-muted-foreground">Pick it up from {order.pickup} at the counter. Pay when you collect.</p>
              <p className="mt-4 text-sm text-muted-foreground">This is a portfolio demo, so no real order was placed.</p>
              <button type="button" onClick={onDone} className="btn-accent mt-6 w-full">Back to the menu</button>
            </div>
          ) : lines.length === 0 ? (
            <div className="px-5 pb-8">
              <p className="text-muted-foreground">Your basket is empty. Add something fresh from today's menu.</p>
              <Dialog.Close className="btn-accent mt-6 w-full">Browse the menu</Dialog.Close>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
                {lines.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 py-3">
                    <img src={p.image} alt="" width={48} height={48} className="h-12 w-12 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-sm text-muted-foreground tabular-nums">{euro(p.price * cart[p.id])}</p>
                    </div>
                    <Qty name={p.name} qty={cart[p.id]} onChange={(q) => setQty(p.id, q)} />
                  </li>
                ))}
              </ul>
              <div className="border-t border-border px-5 py-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="tabular-nums">{euro(total)}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Pay at pickup. Ready in about 20 minutes.</p>
                <button type="button" onClick={onPlace} className="btn-accent mt-4 w-full">Place order</button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CartSheet;
