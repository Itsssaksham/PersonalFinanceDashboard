const mongoose = require("mongoose");

const holdingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    symbol: { type: String, required: true },
    type: { type: String, enum: ["stock", "crypto"], required: true },
    quantity: { type: Number, required: true },
    avgBuyPrice: { type: Number, required: true },
    latestPrice: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Holding", holdingSchema);
