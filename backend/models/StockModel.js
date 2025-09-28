const mongoose = require('mongoose');

const StockSchema = new mongoose.Schema({
  stockSymbol: { type: String, required: true, unique: true },
  parameters: {
    priceEarningsRatio: Number,
    earningsPerShare: Number,
    dividendYield: Number,
    marketCap: Number,
    debtToEquityRatio: Number,
    returnOnEquity: Number,
    returnOnAssets: Number,
    currentRatio: Number,
    quickRatio: Number,
    bookValuePerShare: Number,
  },
});

module.exports = mongoose.model('Stock', StockSchema);
