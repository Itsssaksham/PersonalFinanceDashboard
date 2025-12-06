import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpenseChart({ expenseByCategory = {} }) {
  const labels = Object.keys(expenseByCategory);
  const values = Object.values(expenseByCategory);

  if (!labels.length) {
    return (
      <div className="bg-slate-800 p-4 rounded-xl h-72 flex items-center justify-center text-slate-400 text-sm">
        Add some expense transactions to see category breakdown.
      </div>
    );
  }

  const data = {
    labels,
    datasets: [
      {
        data: values
      }
    ]
  };

  return (
    <div className="bg-slate-800 p-4 rounded-xl h-72">
      <p className="text-sm text-slate-300 mb-2">Expenses by Category</p>
      <Pie data={data} />
    </div>
  );
}
