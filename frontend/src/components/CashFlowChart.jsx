import { Chart } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler,
} from "chart.js";
import { useTheme } from "../context/ThemeContext";
import { monthlySeries } from "../lib/analytics";
import { formatCurrency } from "../lib/format";
import { EmptyState } from "./States";
import Icon from "./icons";

ChartJS.register(
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler
);

export default function CashFlowChart({ transactions = [] }) {
  const { theme } = useTheme();
  const series = monthlySeries(transactions, 6);
  const hasData = transactions.length > 0;

  const grid = theme === "dark" ? "rgba(148,163,184,0.12)" : "rgba(15,21,38,0.07)";
  const tick = theme === "dark" ? "#94A0B8" : "#5B6478";

  const data = {
    labels: series.map((s) => s.label),
    datasets: [
      {
        type: "bar",
        label: "Income",
        data: series.map((s) => s.income),
        backgroundColor: "rgba(34,197,94,0.85)",
        borderRadius: 6,
        maxBarThickness: 18,
        order: 2,
      },
      {
        type: "bar",
        label: "Expense",
        data: series.map((s) => s.expense),
        backgroundColor: "rgba(244,63,94,0.8)",
        borderRadius: 6,
        maxBarThickness: 18,
        order: 2,
      },
      {
        type: "line",
        label: "Cash balance",
        data: series.map((s) => s.balance),
        borderColor: theme === "dark" ? "#818CF8" : "#4F46E5",
        backgroundColor: "rgba(99,102,241,0.12)",
        borderWidth: 2.5,
        pointRadius: 3,
        pointBackgroundColor: theme === "dark" ? "#818CF8" : "#4F46E5",
        tension: 0.4,
        fill: true,
        order: 1,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}` },
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: tick, font: { size: 11 } } },
      y: {
        grid: { color: grid, drawBorder: false },
        ticks: {
          color: tick,
          font: { size: 11 },
          callback: (v) => formatCurrency(v, { compact: true }),
        },
      },
    },
  };

  const legend = [
    { label: "Income", color: "#22C55E" },
    { label: "Expense", color: "#F43F5E" },
    { label: "Balance", color: theme === "dark" ? "#818CF8" : "#4F46E5" },
  ];

  return (
    <div className="card flex flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-muted">
            <Icon.Trend />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-text">Cash flow</h3>
            <p className="text-xs text-muted">Last 6 months</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {legend.map((l) => (
            <span key={l.label} className="flex items-center gap-1.5 text-xs text-muted">
              <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>
      {hasData ? (
        <div className="h-64">
          <Chart type="bar" data={data} options={options} />
        </div>
      ) : (
        <EmptyState
          icon={<Icon.Trend />}
          title="No activity yet"
          hint="Add income and expense transactions to visualize your monthly cash flow."
        />
      )}
    </div>
  );
}
