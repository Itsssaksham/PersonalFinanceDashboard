// frontend/src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { api } from "../api";
import Navbar from "../components/Navbar";
import NetWorthCard from "../components/NetWorthCard";
import ExpenseChart from "../components/ExpenseChart";
import PortfolioTable from "../components/PortfolioTable";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  // include id field for edit mode
  const [txForm, setTxForm] = useState({
    type: "expense",
    category: "Food",
    amount: "",
    date: "",
    note: "",
    id: null,
  });

  const [holdingForm, setHoldingForm] = useState({
    symbol: "",
    type: "stock",
    quantity: "",
    avgBuyPrice: "",
  });

  const fetchSummary = async () => {
    setLoading(true);
    const { data } = await api.get("/finance/summary");
    setSummary(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleTxChange = (e) =>
    setTxForm({ ...txForm, [e.target.name]: e.target.value });

  const handleHoldingChange = (e) =>
    setHoldingForm({ ...holdingForm, [e.target.name]: e.target.value });

  // ADD + EDIT transaction
  const addTransaction = async (e) => {
    e.preventDefault();

    // EDIT mode (txForm.id not null)
    if (txForm.id) {
      await api.put(`/finance/transactions/${txForm.id}`, {
        type: txForm.type,
        category: txForm.category,
        amount: Number(txForm.amount),
        date: txForm.date,
        note: txForm.note,
      });

      // reset form
      setTxForm({
        type: "expense",
        category: "Food",
        amount: "",
        date: "",
        note: "",
        id: null,
      });

      fetchSummary();
      return;
    }

    // ADD mode
    await api.post("/finance/transactions", {
      type: txForm.type,
      category: txForm.category,
      amount: Number(txForm.amount),
      date: txForm.date || new Date(),
      note: txForm.note,
    });

    setTxForm({
      type: "expense",
      category: "Food",
      amount: "",
      date: "",
      note: "",
      id: null,
    });

    fetchSummary();
  };

  // DELETE transaction
  const deleteTransaction = async (id) => {
    await api.delete(`/finance/transactions/${id}`);
    fetchSummary();
  };

  // CLICK "Edit" → prefill form
  const handleEdit = (t) => {
    setTxForm({
      type: t.type,
      category: t.category,
      amount: t.amount,
      date: t.date ? t.date.slice(0, 10) : "",
      note: t.note || "",
      id: t._id,
    });
  };

  const addHolding = async (e) => {
    e.preventDefault();
    await api.post("/finance/holdings", {
      ...holdingForm,
      quantity: Number(holdingForm.quantity),
      avgBuyPrice: Number(holdingForm.avgBuyPrice),
    });
    setHoldingForm({
      symbol: "",
      type: "stock",
      quantity: "",
      avgBuyPrice: "",
    });
    fetchSummary();
  };

  const exportCSV = () => {
    window.location.href = "http://localhost:5000/api/export/transactions";
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-6">
        {loading ? (
          <p className="text-slate-300">Loading dashboard...</p>
        ) : (
          <>
            <NetWorthCard summary={summary} />

            {/* Top forms: Add transaction + Add holding */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {/* Add / Edit Transaction */}
              <div className="bg-slate-800 p-4 rounded-xl md:col-span-2">
                <div className="flex justify-between mb-3">
                  <p className="text-sm text-slate-300">
                    {txForm.id ? "Edit Transaction" : "Add Transaction"}
                  </p>
                  <button
                    onClick={exportCSV}
                    className="px-3 py-1 text-xs rounded bg-slate-700 hover:bg-slate-600"
                  >
                    Export CSV
                  </button>
                </div>
                <form
                  onSubmit={addTransaction}
                  className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm"
                >
                  <select
                    name="type"
                    value={txForm.type}
                    onChange={handleTxChange}
                    className="bg-slate-700 px-2 py-1 rounded"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                  <input
                    name="category"
                    value={txForm.category}
                    onChange={handleTxChange}
                    placeholder="Category"
                    className="bg-slate-700 px-2 py-1 rounded"
                  />
                  <input
                    name="amount"
                    value={txForm.amount}
                    onChange={handleTxChange}
                    placeholder="Amount"
                    type="number"
                    className="bg-slate-700 px-2 py-1 rounded"
                  />
                  <input
                    name="date"
                    value={txForm.date}
                    onChange={handleTxChange}
                    type="date"
                    className="bg-slate-700 px-2 py-1 rounded"
                  />
                  <input
                    name="note"
                    value={txForm.note}
                    onChange={handleTxChange}
                    placeholder="Note"
                    className="bg-slate-700 px-2 py-1 rounded md:col-span-2"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-500 hover:bg-emerald-600 rounded px-2 py-1 md:col-span-1 col-span-2"
                  >
                    {txForm.id ? "Update" : "Add"}
                  </button>
                </form>
              </div>

              {/* Add Holding */}
              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-sm text-slate-300 mb-3">Add Holding</p>
                <form onSubmit={addHolding} className="space-y-2 text-sm">
                  <input
                    name="symbol"
                    value={holdingForm.symbol}
                    onChange={handleHoldingChange}
                    placeholder="Symbol (AAPL / BTC)"
                    className="bg-slate-700 px-2 py-1 rounded w-full"
                  />
                  <select
                    name="type"
                    value={holdingForm.type}
                    onChange={handleHoldingChange}
                    className="bg-slate-700 px-2 py-1 rounded w-full"
                  >
                    <option value="stock">Stock</option>
                    <option value="crypto">Crypto</option>
                  </select>
                  <input
                    name="quantity"
                    value={holdingForm.quantity}
                    onChange={handleHoldingChange}
                    placeholder="Quantity"
                    type="number"
                    className="bg-slate-700 px-2 py-1 rounded w-full"
                  />
                  <input
                    name="avgBuyPrice"
                    value={holdingForm.avgBuyPrice}
                    onChange={handleHoldingChange}
                    placeholder="Avg buy price"
                    type="number"
                    className="bg-slate-700 px-2 py-1 rounded w-full"
                  />
                  <button
                    type="submit"
                    className="w-full bg-indigo-500 hover:bg-indigo-600 rounded px-2 py-1"
                  >
                    Add Holding
                  </button>
                </form>
              </div>
            </div>

            {/* Charts + Portfolio */}
            <div className="grid md:grid-cols-2 gap-4">
              <ExpenseChart expenseByCategory={summary.expenseByCategory} />
              <PortfolioTable holdings={summary.holdings} />
            </div>

            {/* Transaction List with Edit/Delete */}
            <div className="bg-slate-800 p-4 rounded-xl mt-6">
              <p className="text-sm text-slate-300 mb-3">All Transactions</p>

              {summary.transactions && summary.transactions.length ? (
                <table className="w-full text-sm text-slate-200">
                  <thead className="text-xs text-slate-400 border-b border-slate-700">
                    <tr>
                      <th className="py-2 text-left">Type</th>
                      <th className="py-2 text-left">Category</th>
                      <th className="py-2 text-right">Amount</th>
                      <th className="py-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.transactions.map((t) => (
                      <tr
                        key={t._id}
                        className="border-b border-slate-700/70"
                      >
                        <td className="py-2 capitalize">{t.type}</td>
                        <td className="py-2">{t.category}</td>
                        <td className="py-2 text-right">₹ {t.amount}</td>
                        <td className="py-2 text-right space-x-2">
                          <button
                            onClick={() => handleEdit(t)}
                            className="px-2 py-1 text-xs rounded bg-blue-500 hover:bg-blue-600"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTransaction(t._id)}
                            className="px-2 py-1 text-xs rounded bg-red-500 hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-slate-500 text-sm">No transactions yet.</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
