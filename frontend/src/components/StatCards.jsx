import { formatCurrency, formatPercent } from "../lib/format";
import { savingsRate } from "../lib/analytics";
import Icon from "./icons";

function KpiCard({ icon, label, value, foot, tone = "default" }) {
  const toneText =
    tone === "pos" ? "text-pos" : tone === "neg" ? "text-neg" : "text-text";
  return (
    <div className="card p-5 transition-shadow hover:shadow-card-lg">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-muted">
          {icon}
        </span>
      </div>
      <p className={`mt-3 font-display text-2xl font-bold tabular ${toneText}`}>
        {value}
      </p>
      {foot && <div className="mt-1.5 text-xs text-muted">{foot}</div>}
    </div>
  );
}

export default function StatCards({ summary }) {
  const {
    netWorth = 0,
    netCash = 0,
    portfolioValue = 0,
    totalIncome = 0,
    totalExpense = 0,
  } = summary || {};

  const rate = savingsRate({ totalIncome, totalExpense });

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Net worth hero */}
      <div className="card relative overflow-hidden p-5 sm:col-span-2 xl:col-span-1">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl"
          style={{ background: "rgb(var(--brand))" }}
        />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted">Net worth</span>
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand/15 text-brand">
              <Icon.Trend />
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold tabular text-text">
            {formatCurrency(netWorth)}
          </p>
          <p className="mt-1.5 text-xs text-muted">
            Cash {formatCurrency(netCash, { compact: true })} · Investments{" "}
            {formatCurrency(portfolioValue, { compact: true })}
          </p>
        </div>
      </div>

      <KpiCard
        icon={<Icon.ArrowUp />}
        label="Total income"
        value={formatCurrency(totalIncome)}
        tone="pos"
        foot="All recorded inflows"
      />
      <KpiCard
        icon={<Icon.ArrowDown />}
        label="Total expenses"
        value={formatCurrency(totalExpense)}
        tone="neg"
        foot="All recorded outflows"
      />
      <KpiCard
        icon={<Icon.Wallet />}
        label="Savings rate"
        value={formatPercent(rate, 0)}
        tone={rate >= 0 ? "pos" : "neg"}
        foot={
          rate >= 20
            ? "Healthy — keep it up"
            : rate >= 0
            ? "Room to save more"
            : "Spending exceeds income"
        }
      />
    </div>
  );
}
