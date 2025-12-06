const axios = require("axios");

const getStockPrice = async (symbol) => {
  const apiKey = process.env.ALPHAVANTAGE_API_KEY;
  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;

  const { data } = await axios.get(url);
  const quote = data["Global Quote"] || {};
  const price = parseFloat(quote["05. price"]) || 0;
  return price;
};

const getCryptoPrice = async (symbol) => {
  const apiKey = process.env.ALPHAVANTAGE_API_KEY;
  const url = `https://www.alphavantage.co/query?function=CURRENCY_EXCHANGE_RATE&from_currency=${symbol}&to_currency=USD&apikey=${apiKey}`;

  const { data } = await axios.get(url);
  const rate = parseFloat(
    data["Realtime Currency Exchange Rate"]?.["5. Exchange Rate"] || 0
  );
  return rate;
};

module.exports = { getStockPrice, getCryptoPrice };
