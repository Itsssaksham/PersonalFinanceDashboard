// Derive richer analytics on the client from the raw summary payload.

const monthKey = (d) => {
  const dt = new Date(d);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
};

// Last N months of income vs expense, plus a running cash-balance line.
export function monthlySeries(transactions = [], months = 6) {
  const now = new Date();
  const buckets = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
      label: d.toLocaleDateString("en-IN", { month: "short" }),
      income: 0,
      expense: 0,
    });
  }
  const index = new Map(buckets.map((b) => [b.key, b]));
  for (const t of transactions) {
    const b = index.get(monthKey(t.date));
    if (!b) continue;
    if (t.type === "income") b.income += t.amount;
    else b.expense += t.amount;
  }

  // Running balance from ALL history so the line reflects true cash position.
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const balanceByMonth = new Map();
  let running = 0;
  for (const t of sorted) {
    running += t.type === "income" ? t.amount : -t.amount;
    balanceByMonth.set(monthKey(t.date), running);
  }
  let lastKnown = 0;
  for (const b of buckets) {
    if (balanceByMonth.has(b.key)) lastKnown = balanceByMonth.get(b.key);
    b.balance = lastKnown;
  }

  return buckets;
}

export function savingsRate({ totalIncome = 0, totalExpense = 0 }) {
  if (totalIncome <= 0) return 0;
  return ((totalIncome - totalExpense) / totalIncome) * 100;
}

export function topCategories(expenseByCategory = {}, limit = 5) {
  const total = Object.values(expenseByCategory).reduce((s, v) => s + v, 0) || 1;
  return Object.entries(expenseByCategory)
    .map(([name, value]) => ({ name, value, share: (value / total) * 100 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}

export function portfolioStats(holdings = []) {
  let cost = 0;
  let value = 0;
  for (const h of holdings) {
    cost += h.avgBuyPrice * h.quantity;
    value += h.latestPrice * h.quantity;
  }
  const pnl = value - cost;
  const pnlPct = cost > 0 ? (pnl / cost) * 100 : 0;
  return { cost, value, pnl, pnlPct };
}
