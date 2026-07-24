import { useMemo, useState } from "react";
import { formatCurrency, formatDate, colorForIndex } from "../lib/format";
import { EmptyState } from "./States";
import Icon from "./icons";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "income", label: "Income" },
  { key: "expense", label: "Expense" },
];

export default function TransactionsTable({
  transactions = [],
  onAdd,
  onEdit,
  onDelete,
  onExport,
  exporting,
}) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return transactions.filter((t) => {
      if (filter !== "all" && t.type !== filter) return false;
      if (!q) return true;
      return (
        t.category?.toLowerCase().includes(q) ||
        t.note?.toLowerCase().includes(q)
      );
    });
  }, [transactions, filter, query]);

  return (
    <div className="card p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-muted">
            <Icon.Wallet />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-text">
              Transactions
            </h3>
            <p className="text-xs text-muted">
              {rows.length} of {transactions.length} shown
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onExport}
            disabled={exporting || !transactions.length}
            className="btn-ghost h-9 px-2.5"
            title="Export CSV"
          >
            <Icon.Download width={16} height={16} />
            <span className="hidden sm:inline">
              {exporting ? "Exporting…" : "Export"}
            </span>
          </button>
          <button onClick={onAdd} className="btn-primary h-9 px-3">
            <Icon.Plus width={16} height={16} /> Add
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-surface-2 p-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === f.key
                  ? "bg-surface text-text shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative min-w-[180px] flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Icon.Search width={16} height={16} />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search category or note…"
            className="field pl-9"
          />
        </div>
      </div>

      {!transactions.length ? (
        <EmptyState
          icon={<Icon.Wallet />}
          title="No transactions yet"
          hint="Record your income and expenses to build your financial picture."
          action={
            <button onClick={onAdd} className="btn-primary">
              <Icon.Plus width={16} height={16} /> Add your first transaction
            </button>
          }
        />
      ) : !rows.length ? (
        <EmptyState title="No matches" hint="Try a different search or filter." />
      ) : (
        <div className="-mx-2 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted">
                <th className="px-2 py-2 text-left font-medium">Category</th>
                <th className="px-2 py-2 text-left font-medium">Date</th>
                <th className="px-2 py-2 text-left font-medium">Note</th>
                <th className="px-2 py-2 text-right font-medium">Amount</th>
                <th className="px-2 py-2" />
              </tr>
            </thead>
            <tbody>
              {rows.map((t, i) => (
                <tr
                  key={t._id}
                  className="group border-b border-border/60 last:border-0"
                >
                  <td className="px-2 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: colorForIndex(i) }}
                      />
                      <span className="font-medium text-text">{t.category}</span>
                    </div>
                  </td>
                  <td className="px-2 py-2.5 text-muted">{formatDate(t.date)}</td>
                  <td className="max-w-[180px] truncate px-2 py-2.5 text-muted">
                    {t.note || "—"}
                  </td>
                  <td
                    className={`px-2 py-2.5 text-right tabular font-semibold ${
                      t.type === "income" ? "text-pos" : "text-neg"
                    }`}
                  >
                    {t.type === "income" ? "+" : "−"}
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="px-2 py-2.5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <button
                        onClick={() => onEdit(t)}
                        className="grid h-7 w-7 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-brand"
                        title="Edit"
                      >
                        <Icon.Edit width={15} height={15} />
                      </button>
                      <button
                        onClick={() => onDelete(t._id)}
                        className="grid h-7 w-7 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-neg"
                        title="Delete"
                      >
                        <Icon.Trash width={15} height={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
