const cron = require("node-cron");
const Holding = require("../models/Holding");
const { getStockPrice, getCryptoPrice } = require("./marketDataService");

const startCronJobs = () => {
  cron.schedule("0 9 * * *", async () => {
    console.log("Running daily price update cron...");
    const holdings = await Holding.find({});
    for (const h of holdings) {
      try {
        let latestPrice = 0;
        if (h.type === "stock") {
          latestPrice = await getStockPrice(h.symbol);
        } else {
          latestPrice = await getCryptoPrice(h.symbol);
        }
        h.latestPrice = latestPrice;
        await h.save();
      } catch (err) {
        console.error("Error updating price for", h.symbol, err.message);
      }
    }
  });
};

module.exports = { startCronJobs };
