require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const financeRoutes = require("./routes/financeRoutes");
const exportRoutes = require("./routes/exportRoutes");
const { startCronJobs } = require("./services/cronJobs");
const { seedAdmin } = require("./services/seed");

const app = express();

// Allow the configured client plus any localhost dev port (5173, 5273, …).
const allowed = new Set(
  [process.env.CLIENT_URL, "http://localhost:5173", "http://localhost:5273"].filter(
    Boolean
  )
);
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true); // curl / same-origin
      if (allowed.has(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return cb(null, true);
      }
      return cb(null, false);
    },
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Finance Dashboard API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/finance", financeRoutes);
app.use("/api/export", exportRoutes);

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    await seedAdmin();
    startCronJobs();
    app.listen(PORT, () => console.log(`✓ Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error("✗ Failed to start server:", err);
    process.exit(1);
  }
})();
