export default function PortfolioTable({ holdings = [] }) {
  const format = (n) =>
    n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  return (
    <div className="bg-slate-800 p-4 rounded-xl">
      <div className="flex justify-between mb-3">
        <p className="text-sm text-slate-300">Portfolio Holdings</p>
      </div>
      <table className="w-full text-sm text-slate-200">
        <thead className="text-xs text-slate-400 border-b border-slate-700">
          <tr>
            <th className="py-2 text-left">Symbol</th>
            <th className="py-2 text-right">Qty</th>
            <th className="py-2 text-right">Avg Buy</th>
            <th className="py-2 text-right">Last Price</th>
            <th className="py-2 text-right">P&L</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((h) => {
            const cost = h.avgBuyPrice * h.quantity;
            const current = h.latestPrice * h.quantity;
            const pnl = current - cost;
            return (
              <tr key={h._id} className="border-b border-slate-700/70">
                <td className="py-2">{h.symbol}</td>
                <td className="py-2 text-right">{h.quantity}</td>
                <td className="py-2 text-right">₹ {format(h.avgBuyPrice)}</td>
                <td className="py-2 text-right">₹ {format(h.latestPrice)}</td>
                <td
                  className={
                    "py-2 text-right " +
                    (pnl >= 0 ? "text-emerald-400" : "text-red-400")
                  }
                >
                  ₹ {format(pnl)}
                </td>
              </tr>
            );
          })}
          {!holdings.length && (
            <tr>
              <td colSpan={5} className="py-4 text-center text-slate-500">
                No holdings yet. Add some via the quick form on the dashboard.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
