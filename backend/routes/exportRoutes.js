const express = require("express");
const { protect } = require("../middleware/auth");
const Transaction = require("../models/Transaction");
const createCsvWriter = require("csv-writer").createObjectCsvStringifier;

const router = express.Router();

router.get("/transactions", protect, async (req, res) => {
  const tx = await Transaction.find({ user: req.user._id }).lean();

  const csvWriter = createCsvWriter({
    header: [
      { id: "type", title: "TYPE" },
      { id: "category", title: "CATEGORY" },
      { id: "amount", title: "AMOUNT" },
      { id: "date", title: "DATE" },
      { id: "note", title: "NOTE" }
    ],
  });

  const csv =
    csvWriter.getHeaderString() +
    csvWriter.stringifyRecords(
      tx.map((t) => ({
        ...t,
        date: t.date.toISOString(),
      }))
    );

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=transactions.csv");
  res.send(csv);
});

module.exports = router;
