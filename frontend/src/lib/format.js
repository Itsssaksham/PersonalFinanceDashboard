// Centralized formatting helpers. Data is stored in INR (₹) across the app.

export const formatCurrency = (n, { compact = false } = {}) => {
  const value = Number(n) || 0;
  if (compact && Math.abs(value) >= 100000) {
    return (
      "₹" +
      value.toLocaleString("en-IN", {
        notation: "compact",
        maximumFractionDigits: 1,
      })
    );
  }
  return (
    "₹" +
    value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    })
  );
};

export const formatNumber = (n, digits = 2) =>
  (Number(n) || 0).toLocaleString("en-IN", { maximumFractionDigits: digits });

export const formatPercent = (n, digits = 1) => {
  const value = Number(n) || 0;
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(digits)}%`;
};

export const formatDate = (d) => {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatMonth = (d) =>
  new Date(d).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });

// Deterministic vivid color for a category label (used by charts/legends).
const PALETTE = [
  "#6366F1",
  "#22C55E",
  "#F59E0B",
  "#EC4899",
  "#06B6D4",
  "#8B5CF6",
  "#EF4444",
  "#14B8A6",
  "#F97316",
  "#3B82F6",
  "#A855F7",
  "#10B981",
];

export const colorForIndex = (i) => PALETTE[i % PALETTE.length];
export const palette = PALETTE;
