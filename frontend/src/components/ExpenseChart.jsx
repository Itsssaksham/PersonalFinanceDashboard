import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";
import { colorForIndex, formatCurrency } from "../lib/format";
import { topCategories } from "../lib/analytics";
import { EmptyState } from "./States";
import Icon from "./icons";

ChartJS.register(ArcElement, Tooltip);

export default function ExpenseChart({ expenseByCategory = {} }) {
  const labels = Object.keys(expenseByCategory);
  const values = Object.values(expenseByCategory);
  const total = values.reduce((s, v) => s + v, 0);
  const cats = topCategories(expenseByCategory, 6);

  return (
    <div className="card flex flex-col p-5">
      <div className="mb-1 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-muted">
          <Icon.Chart />
        </span>
        <div>
          <h3 className="font-display text-sm font-bold text-text">
            Spending by category
          </h3>
          <p className="text-xs text-muted">Where your money goes</p>
        </div>
      </div>

      {!labels.length ? (
        <div className="mt-4 flex-1">
          <EmptyState
            icon={<Icon.Chart />}
            title="No expenses yet"
            hint="Add a few expense transactions to see your category breakdown."
          />
        </div>
      ) : (
        <div className="mt-4 grid items-center gap-6 sm:grid-cols-[10rem_1fr]">
          <div className="relative mx-auto h-40 w-40">
            <Doughnut
              data={{
                labels,
                datasets: [
                  {
                    data: values,
                    backgroundColor: labels.map((_, i) => colorForIndex(i)),
                    borderWidth: 0,
                    hoverOffset: 6,
                  },
                ],
              }}
              options={{
                cutout: "72%",
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      label: (ctx) =>
                        ` ${ctx.label}: ${formatCurrency(ctx.parsed)}`,
                    },
                  },
                },
                maintainAspectRatio: false,
              }}
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[10px] font-medium uppercase tracking-wide text-muted">
                Total
              </span>
              <span className="font-display text-sm font-bold tabular text-text">
                {formatCurrency(total, { compact: true })}
              </span>
            </div>
          </div>

          <ul className="space-y-2.5">
            {cats.map((c, i) => (
              <li key={c.name} className="flex items-center gap-3 text-sm">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: colorForIndex(i) }}
                />
                <span className="flex-1 truncate text-text">{c.name}</span>
                <span className="tabular text-muted">
                  {c.share.toFixed(0)}%
                </span>
                <span className="w-20 text-right font-medium tabular text-text">
                  {formatCurrency(c.value, { compact: true })}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
