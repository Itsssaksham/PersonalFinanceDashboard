// backend/routes/financeRoutes.js
const express = require("express");
const Transaction = require("../models/Transaction");
const Holding = require("../models/Holding");
const { protect } = require("../middleware/auth");
const { getStockPrice, getCryptoPrice } = require("../services/marketDataService");

const router = express.Router();

// =============== TRANSACTIONS CRUD ===============

// GET /api/finance/transactions
router.get("/transactions", protect, async (req, res) => {
  const tx = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
  res.json(tx);
});

// POST /api/finance/transactions
router.post("/transactions", protect, async (req, res) => {
  const { type, category, amount, date, note } = req.body;
  const tx = new Transaction({
    user: req.user._id,
    type,
    category,
    amount,
    date: date || new Date(),
    note,
  });
  await tx.save();
  res.json(tx);
});

// PUT /api/finance/transactions/:id  (EDIT)
router.put("/transactions/:id", protect, async (req, res) => {
  const { type, category, amount, date, note } = req.body;

  const tx = await Transaction.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { type, category, amount, date, note },
    { new: true }
  );

  if (!tx) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  res.json(tx);
});

// DELETE /api/finance/transactions/:id  (DELETE)
router.delete("/transactions/:id", protect, async (req, res) => {
  const tx = await Transaction.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!tx) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  res.json({ message: "Transaction deleted" });
});

// =============== HOLDINGS CRUD ===============

// GET /api/finance/holdings
router.get("/holdings", protect, async (req, res) => {
  const holdings = await Holding.find({ user: req.user._id });
  res.json(holdings);
});

// POST /api/finance/holdings
router.post("/holdings", protect, async (req, res) => {
  const { symbol, type, quantity, avgBuyPrice } = req.body;

  let latestPrice = 0;
  if (type === "stock") latestPrice = await getStockPrice(symbol);
  else latestPrice = await getCryptoPrice(symbol);

  const holding = new Holding({
    user: req.user._id,
    symbol,
    type,
    quantity,
    avgBuyPrice,
    latestPrice,
  });
  await holding.save();
  res.json(holding);
});

// DELETE /api/finance/holdings/:id
router.delete("/holdings/:id", protect, async (req, res) => {
  const holding = await Holding.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!holding) {
    return res.status(404).json({ message: "Holding not found" });
  }

  res.json({ message: "Holding deleted" });
});

// POST /api/finance/holdings/refresh  (refresh latest prices for this user)
router.post("/holdings/refresh", protect, async (req, res) => {
  const holdings = await Holding.find({ user: req.user._id });

  await Promise.all(
    holdings.map(async (h) => {
      try {
        const latestPrice =
          h.type === "stock"
            ? await getStockPrice(h.symbol)
            : await getCryptoPrice(h.symbol);
        // Keep the previous price if the provider returns 0 (rate limit / bad symbol).
        if (latestPrice > 0) {
          h.latestPrice = latestPrice;
          await h.save();
        }
      } catch (err) {
        console.error("Refresh failed for", h.symbol, err.message);
      }
    })
  );

  const updated = await Holding.find({ user: req.user._id });
  res.json(updated);
});

// =============== DASHBOARD SUMMARY ===============

// GET /api/finance/summary
router.get("/summary", protect, async (req, res) => {
  const [transactions, holdings] = await Promise.all([
    Transaction.find({ user: req.user._id }).sort({ date: -1 }),
    Holding.find({ user: req.user._id }),
  ]);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const netCash = totalIncome - totalExpense;

  const portfolioValue = holdings.reduce(
    (sum, h) => sum + h.latestPrice * h.quantity,
    0
  );

  const netWorth = netCash + portfolioValue;

  const expenseByCategory = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expenseByCategory[t.category] =
        (expenseByCategory[t.category] || 0) + t.amount;
    });

  res.json({
    netWorth,
    netCash,
    portfolioValue,
    totalIncome,
    totalExpense,
    expenseByCategory,
    holdings,
    transactions, // 👈 send full transaction list to frontend
  });
});

module.exports = router;
