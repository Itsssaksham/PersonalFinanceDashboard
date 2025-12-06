export default function NetWorthCard({ summary }) {
  const {
    netWorth = 0,
    netCash = 0,
    portfolioValue = 0,
    totalIncome = 0,
    totalExpense = 0
  } = summary || {};

  const format = (n) =>
    n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-slate-800 p-4 rounded-xl">
        <p className="text-xs text-slate-400">Net Worth</p>
        <p className="text-2xl font-semibold text-emerald-400">
          ₹ {format(netWorth)}
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-xl">
        <p className="text-xs text-slate-400">Net Cash</p>
        <p className="text-xl font-semibold text-sky-300">
          ₹ {format(netCash)}
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-xl">
        <p className="text-xs text-slate-400">Portfolio Value</p>
        <p className="text-xl font-semibold text-indigo-300">
          ₹ {format(portfolioValue)}
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-xl">
        <p className="text-xs text-slate-400">Income vs Expense</p>
        <p className="text-sm text-slate-200">
          Income: ₹ {format(totalIncome)}
        </p>
        <p className="text-sm text-slate-200">
          Expense: ₹ {format(totalExpense)}
        </p>
      </div>
    </div>
  );
}
