import { useEffect, useState, useCallback } from "react";
import { api, downloadWithAuth } from "../api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import StatCards from "../components/StatCards";
import ExpenseChart from "../components/ExpenseChart";
import CashFlowChart from "../components/CashFlowChart";
import PortfolioTable from "../components/PortfolioTable";
import TransactionsTable from "../components/TransactionsTable";
import TransactionForm from "../components/TransactionForm";
import HoldingForm from "../components/HoldingForm";
import Modal from "../components/Modal";
import Toast from "../components/Toast";
import { DashboardSkeleton } from "../components/States";

const EMPTY_SUMMARY = {
  netWorth: 0,
  netCash: 0,
  portfolioValue: 0,
  totalIncome: 0,
  totalExpense: 0,
  expenseByCategory: {},
  holdings: [],
  transactions: [],
};

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [txModal, setTxModal] = useState({ open: false, initial: null });
  const [holdingModal, setHoldingModal] = useState(false);

  const notify = (message, tone = "error") => setToast({ message, tone });

  const fetchSummary = useCallback(async ({ silent } = {}) => {
    if (!silent) setLoading(true);
    try {
      const { data } = await api.get("/finance/summary");
      setSummary(data);
    } catch (err) {
      if (err?.response?.status !== 401) {
        setSummary(EMPTY_SUMMARY);
        notify("Couldn't reach the server. Showing an empty dashboard.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const saveTransaction = async (payload) => {
    setBusy(true);
    try {
      if (payload.id) {
        await api.put(`/finance/transactions/${payload.id}`, payload);
        notify("Transaction updated.", "success");
      } else {
        await api.post("/finance/transactions", payload);
        notify("Transaction added.", "success");
      }
      setTxModal({ open: false, initial: null });
      await fetchSummary({ silent: true });
    } catch {
      notify("Couldn't save the transaction.");
    } finally {
      setBusy(false);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/finance/transactions/${id}`);
      await fetchSummary({ silent: true });
      notify("Transaction deleted.", "success");
    } catch {
      notify("Couldn't delete the transaction.");
    }
  };

  const editTransaction = (t) =>
    setTxModal({
      open: true,
      initial: {
        type: t.type,
        category: t.category,
        amount: t.amount,
        date: t.date ? t.date.slice(0, 10) : "",
        note: t.note || "",
        id: t._id,
      },
    });

  const addHolding = async (payload) => {
    setBusy(true);
    try {
      await api.post("/finance/holdings", payload);
      setHoldingModal(false);
      await fetchSummary({ silent: true });
      notify("Holding added.", "success");
    } catch {
      notify("Couldn't add the holding.");
    } finally {
      setBusy(false);
    }
  };

  const deleteHolding = async (id) => {
    try {
      await api.delete(`/finance/holdings/${id}`);
      await fetchSummary({ silent: true });
      notify("Holding removed.", "success");
    } catch {
      notify("Couldn't remove the holding.");
    }
  };

  const refreshPrices = async () => {
    setRefreshing(true);
    try {
      await api.post("/finance/holdings/refresh");
      await fetchSummary({ silent: true });
      notify("Prices updated.", "success");
    } catch {
      notify("Couldn't refresh prices right now.");
    } finally {
      setRefreshing(false);
    }
  };

  const exportCSV = async () => {
    setExporting(true);
    try {
      await downloadWithAuth("/export/transactions", "transactions.csv");
    } catch {
      notify("Couldn't export your transactions.");
    } finally {
      setExporting(false);
    }
  };

  const data = summary || EMPTY_SUMMARY;
  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 animate-fade-up">
          <h1 className="font-display text-2xl font-bold tracking-tight text-text">
            Good to see you, {firstName}.
          </h1>
          <p className="mt-1 text-sm text-muted">
            Here's how your money is doing today.
          </p>
        </div>

        {loading ? (
          <DashboardSkeleton />
        ) : (
          <div className="space-y-6 animate-fade-up">
            <StatCards summary={data} />

            <div className="grid gap-6 lg:grid-cols-2">
              <CashFlowChart transactions={data.transactions} />
              <ExpenseChart expenseByCategory={data.expenseByCategory} />
            </div>

            <PortfolioTable
              holdings={data.holdings}
              onAdd={() => setHoldingModal(true)}
              onDelete={deleteHolding}
              onRefresh={refreshPrices}
              refreshing={refreshing}
            />

            <TransactionsTable
              transactions={data.transactions}
              onAdd={() => setTxModal({ open: true, initial: null })}
              onEdit={editTransaction}
              onDelete={deleteTransaction}
              onExport={exportCSV}
              exporting={exporting}
            />
          </div>
        )}
      </main>

      <Modal
        open={txModal.open}
        onClose={() => setTxModal({ open: false, initial: null })}
        title={txModal.initial ? "Edit transaction" : "Add transaction"}
        subtitle="Record an income or an expense."
      >
        <TransactionForm
          initial={txModal.initial}
          onSave={saveTransaction}
          onCancel={() => setTxModal({ open: false, initial: null })}
          busy={busy}
        />
      </Modal>

      <Modal
        open={holdingModal}
        onClose={() => setHoldingModal(false)}
        title="Add holding"
        subtitle="Track a stock or crypto position."
      >
        <HoldingForm
          onSave={addHolding}
          onCancel={() => setHoldingModal(false)}
          busy={busy}
        />
      </Modal>

      <Toast toast={toast} onDone={() => setToast(null)} />
    </div>
  );
}
