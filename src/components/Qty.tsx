import { Minus, Plus } from "lucide-react";

type Props = { name: string; qty: number; onChange: (qty: number) => void };

const Qty = ({ name, qty, onChange }: Props) =>
  qty === 0 ? (
    <button type="button" onClick={() => onChange(1)} className="icon-btn bg-accent text-accent-foreground hover:bg-[hsl(142_64%_23%)]" aria-label={`Add ${name} to basket`}>
      <Plus size={20} aria-hidden="true" />
    </button>
  ) : (
    <div className="flex items-center rounded-full bg-accent text-accent-foreground" role="group" aria-label={`${name} quantity`}>
      <button type="button" onClick={() => onChange(qty - 1)} className="icon-btn" aria-label={`Remove one ${name}`}>
        <Minus size={18} aria-hidden="true" />
      </button>
      <span className="min-w-5 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} className="icon-btn" aria-label={`Add one more ${name}`}>
        <Plus size={18} aria-hidden="true" />
      </button>
    </div>
  );

export default Qty;
