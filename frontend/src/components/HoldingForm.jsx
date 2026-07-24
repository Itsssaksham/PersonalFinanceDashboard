import { useState } from "react";

const empty = { symbol: "", type: "stock", quantity: "", avgBuyPrice: "" };

export default function HoldingForm({ onSave, onCancel, busy }) {
  const [form, setForm] = useState(empty);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      symbol: form.symbol.trim().toUpperCase(),
      quantity: Number(form.quantity),
      avgBuyPrice: Number(form.avgBuyPrice),
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Symbol</label>
          <input
            name="symbol"
            value={form.symbol}
            onChange={change}
            className="field uppercase"
            placeholder="AAPL / BTC"
            required
          />
        </div>
        <div>
          <label className="label">Asset type</label>
          <select
            name="type"
            value={form.type}
            onChange={change}
            className="field"
          >
            <option value="stock">Stock</option>
            <option value="crypto">Crypto</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Quantity</label>
          <input
            name="quantity"
            value={form.quantity}
            onChange={change}
            type="number"
            min="0"
            step="any"
            className="field tabular"
            placeholder="0"
            required
          />
        </div>
        <div>
          <label className="label">Avg buy price (₹)</label>
          <input
            name="avgBuyPrice"
            value={form.avgBuyPrice}
            onChange={change}
            type="number"
            min="0"
            step="any"
            className="field tabular"
            placeholder="0.00"
            required
          />
        </div>
      </div>
      <p className="rounded-lg bg-surface-2 px-3 py-2 text-xs text-muted">
        We'll fetch the latest market price automatically when you add this
        holding.
      </p>
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={busy}>
          {busy ? "Adding…" : "Add holding"}
        </button>
      </div>
    </form>
  );
}
