import { useState } from "react";

const EXPENSE_CATEGORIES = [
  "Food",
  "Rent",
  "Transport",
  "Shopping",
  "Utilities",
  "Health",
  "Entertainment",
  "Travel",
  "Education",
  "Other",
];
const INCOME_CATEGORIES = ["Salary", "Freelance", "Investment", "Gift", "Other"];

const empty = {
  type: "expense",
  category: "Food",
  amount: "",
  date: "",
  note: "",
  id: null,
};

export default function TransactionForm({ initial, onSave, onCancel, busy }) {
  const [form, setForm] = useState(initial || empty);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      amount: Number(form.amount),
      date: form.date || new Date().toISOString(),
    });
  };

  const categories =
    form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-surface-2 p-1">
        {["expense", "income"].map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setForm({ ...form, type: t })}
            className={`rounded-lg px-3 py-2 text-sm font-semibold capitalize transition-colors ${
              form.type === t
                ? t === "income"
                  ? "bg-pos text-white shadow-sm"
                  : "bg-neg text-white shadow-sm"
                : "text-muted hover:text-text"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Category</label>
          <input
            name="category"
            list="tx-categories"
            value={form.category}
            onChange={change}
            className="field"
            placeholder="Category"
            required
          />
          <datalist id="tx-categories">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        <div>
          <label className="label">Amount (₹)</label>
          <input
            name="amount"
            value={form.amount}
            onChange={change}
            type="number"
            min="0"
            step="0.01"
            className="field tabular"
            placeholder="0.00"
            required
          />
        </div>
      </div>

      <div>
        <label className="label">Date</label>
        <input
          name="date"
          value={form.date}
          onChange={change}
          type="date"
          className="field"
        />
      </div>

      <div>
        <label className="label">Note (optional)</label>
        <input
          name="note"
          value={form.note}
          onChange={change}
          className="field"
          placeholder="e.g. Groceries at the market"
        />
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={busy}>
          {busy ? "Saving…" : form.id ? "Update transaction" : "Add transaction"}
        </button>
      </div>
    </form>
  );
}
