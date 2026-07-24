const User = require("../models/User");
const Transaction = require("../models/Transaction");
const Holding = require("../models/Holding");

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@ledger.app").toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin12345";
const ADMIN_NAME = process.env.ADMIN_NAME || "Admin";

const monthsAgo = (m, day = 15) => {
  const d = new Date();
  d.setMonth(d.getMonth() - m, day);
  return d;
};

// Ensure a ready-to-use admin account exists, and give it demo data the first
// time so the dashboard isn't empty. Safe to run on every startup.
async function seedAdmin() {
  let admin = await User.findOne({ email: ADMIN_EMAIL });

  if (!admin) {
    admin = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD, // hashed by the User pre-save hook
      isAdmin: true,
    });
    console.log("✓ Seeded admin account:", ADMIN_EMAIL);
  } else if (!admin.isAdmin) {
    admin.isAdmin = true;
    await admin.save();
  }

  const existingTx = await Transaction.countDocuments({ user: admin._id });
  if (existingTx === 0) {
    await Transaction.insertMany(
      [
        { type: "income", category: "Salary", amount: 85000, date: monthsAgo(2, 1), note: "Monthly salary" },
        { type: "income", category: "Salary", amount: 85000, date: monthsAgo(1, 1), note: "Monthly salary" },
        { type: "income", category: "Salary", amount: 85000, date: monthsAgo(0, 1), note: "Monthly salary" },
        { type: "income", category: "Freelance", amount: 22000, date: monthsAgo(1, 12), note: "Side project" },
        { type: "expense", category: "Rent", amount: 28000, date: monthsAgo(2, 3), note: "Apartment" },
        { type: "expense", category: "Rent", amount: 28000, date: monthsAgo(1, 3), note: "Apartment" },
        { type: "expense", category: "Rent", amount: 28000, date: monthsAgo(0, 3), note: "Apartment" },
        { type: "expense", category: "Food", amount: 9400, date: monthsAgo(1, 8), note: "Groceries & dining" },
        { type: "expense", category: "Food", amount: 8100, date: monthsAgo(0, 9), note: "Groceries & dining" },
        { type: "expense", category: "Transport", amount: 4200, date: monthsAgo(0, 6), note: "Fuel & rides" },
        { type: "expense", category: "Shopping", amount: 6700, date: monthsAgo(1, 20), note: "Clothing" },
        { type: "expense", category: "Utilities", amount: 3500, date: monthsAgo(0, 4), note: "Electricity & internet" },
        { type: "expense", category: "Entertainment", amount: 2600, date: monthsAgo(0, 14), note: "Streaming & outings" },
      ].map((t) => ({ ...t, user: admin._id }))
    );
    console.log("✓ Seeded demo transactions for admin");
  }

  const existingHoldings = await Holding.countDocuments({ user: admin._id });
  if (existingHoldings === 0) {
    await Holding.insertMany(
      [
        { symbol: "AAPL", type: "stock", quantity: 12, avgBuyPrice: 15200, latestPrice: 18450 },
        { symbol: "MSFT", type: "stock", quantity: 6, avgBuyPrice: 32000, latestPrice: 34800 },
        { symbol: "BTC", type: "crypto", quantity: 0.15, avgBuyPrice: 4200000, latestPrice: 5100000 },
        { symbol: "ETH", type: "crypto", quantity: 1.2, avgBuyPrice: 210000, latestPrice: 198000 },
      ].map((h) => ({ ...h, user: admin._id }))
    );
    console.log("✓ Seeded demo holdings for admin");
  }
}

module.exports = { seedAdmin, ADMIN_EMAIL, ADMIN_PASSWORD };
