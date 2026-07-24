import { formatCurrency, formatNumber, formatPercent } from "../lib/format";
import { portfolioStats } from "../lib/analytics";
import { EmptyState } from "./States";
import Icon from "./icons";

export default function PortfolioTable({
  holdings = [],
  onAdd,
  onDelete,
  onRefresh,
  refreshing,
}) {
  const { value, pnl, pnlPct } = portfolioStats(holdings);

  return (
    <div className="card flex flex-col p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-muted">
            <Icon.Coins />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-text">
              Investment portfolio
            </h3>
            <p className="text-xs text-muted">
              {holdings.length} holding{holdings.length === 1 ? "" : "s"} ·{" "}
              {formatCurrency(value, { compact: true })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {holdings.length > 0 && (
            <button
              onClick={onRefresh}
              disabled={refreshing}
              className="btn-ghost h-9 px-2.5"
              title="Refresh prices"
            >
              <Icon.Refresh
                width={16}
                height={16}
                className={refreshing ? "animate-spin" : ""}
              />
              <span className="hidden sm:inline">
                {refreshing ? "Updating…" : "Refresh"}
              </span>
            </button>
          )}
          <button onClick={onAdd} className="btn-outline h-9 px-3">
            <Icon.Plus width={16} height={16} /> Add
          </button>
        </div>
      </div>

      {!holdings.length ? (
        <EmptyState
          icon={<Icon.Coins />}
          title="No holdings yet"
          hint="Add your stocks or crypto to track live value and profit/loss."
          action={
            <button onClick={onAdd} className="btn-primary">
              <Icon.Plus width={16} height={16} /> Add holding
            </button>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-surface-2 px-4 py-3">
            <span className="text-xs text-muted">Total P&amp;L</span>
            <span
              className={`ml-auto font-display text-lg font-bold tabular ${
                pnl >= 0 ? "text-pos" : "text-neg"
              }`}
            >
              {pnl >= 0 ? "+" : ""}
              {formatCurrency(pnl)}
            </span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-xs font-semibold tabular ${
                pnl >= 0 ? "bg-pos/15 text-pos" : "bg-neg/15 text-neg"
              }`}
            >
              {formatPercent(pnlPct)}
            </span>
          </div>

          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted">
                  <th className="px-2 py-2 text-left font-medium">Asset</th>
                  <th className="px-2 py-2 text-right font-medium">Qty</th>
                  <th className="px-2 py-2 text-right font-medium">Last price</th>
                  <th className="px-2 py-2 text-right font-medium">Value</th>
                  <th className="px-2 py-2 text-right font-medium">P&amp;L</th>
                  <th className="px-2 py-2" />
                </tr>
              </thead>
              <tbody>
                {holdings.map((h) => {
                  const cost = h.avgBuyPrice * h.quantity;
                  const current = h.latestPrice * h.quantity;
                  const p = current - cost;
                  const pct = cost > 0 ? (p / cost) * 100 : 0;
                  return (
                    <tr
                      key={h._id}
                      className="group border-b border-border/60 last:border-0"
                    >
                      <td className="px-2 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold ${
                              h.type === "crypto"
                                ? "bg-warn/15 text-warn"
                                : "bg-brand/15 text-brand"
                            }`}
                          >
                            {h.symbol.slice(0, 3)}
                          </span>
                          <div className="leading-tight">
                            <p className="font-semibold text-text">{h.symbol}</p>
                            <p className="text-[11px] capitalize text-muted">
                              {h.type} · avg{" "}
                              {formatCurrency(h.avgBuyPrice, { compact: true })}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-2.5 text-right tabular text-text">
                        {formatNumber(h.quantity, 4)}
                      </td>
                      <td className="px-2 py-2.5 text-right tabular text-text">
                        {formatCurrency(h.latestPrice, { compact: true })}
                      </td>
                      <td className="px-2 py-2.5 text-right tabular font-medium text-text">
                        {formatCurrency(current, { compact: true })}
                      </td>
                      <td className="px-2 py-2.5 text-right">
                        <span
                          className={`tabular font-medium ${
                            p >= 0 ? "text-pos" : "text-neg"
                          }`}
                        >
                          {formatPercent(pct)}
                        </span>
                      </td>
                      <td className="px-2 py-2.5 text-right">
                        <button
                          onClick={() => onDelete(h._id)}
                          className="text-muted opacity-0 transition-opacity hover:text-neg group-hover:opacity-100"
                          title="Remove holding"
                        >
                          <Icon.Trash width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
