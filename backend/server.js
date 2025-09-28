// // 





// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");
// const portfolioService = require("./services/portfolioService");
// const { evaluateStockData } = require("./services/stockService");

// const app = express();
// app.use(cors());
// app.use(express.json());

// const MONGO_URI = "mongodb+srv://Market:market@nextgen.um9ctzj.mongodb.net/clientfunds?retryWrites=true&w=majority&appName=nextgenmongodb+srv://harshithsai525_db_user:QoAbFygkPbsHBgdN@cluster0.twkrfkz.mongodb.net/clientdb?retryWrites=true&w=majority&appName=Cluster0";

// mongoose.connect(MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

// const db = mongoose.connection;
// db.on("error", console.error.bind(console, "MongoDB connection error:"));
// db.once("open", () => {
//   console.log("Connected to MongoDB");
// });

// const FundSchema = new mongoose.Schema(
//   {
//     fundCode: String,
//     amount: Number,
//     holdings: { type: Map, of: Number },
//     sectors: { type: Map, of: Number },
//   },
//   { _id: false }
// );

// const ClientSchema = new mongoose.Schema({
//   clientId: { type: String, required: true, unique: true },
//   currency: String,
//   funds: [FundSchema],
// });

// const Client = mongoose.model("Client", ClientSchema);

// app.get("/api/portfolio", async (req, res) => {
//   const { clientId } = req.query;
//   if (!clientId) return res.status(400).json({ error: "Missing clientId" });
  
//   try {
//     const clientData = await Client.findOne({ clientId }, { _id: 0 }).lean();
//     if (!clientData) return res.status(404).json({ error: "Client not found" });
//     res.json(clientData);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// app.get("/api/portfolio/analysis", async (req, res) => {
//   const { clientId } = req.query;
//   if (!clientId) return res.status(400).json({ error: "Missing clientId" });
  
//   try {
//     const clientData = await Client.findOne({ clientId }, { _id: 0 }).lean();
//     if (!clientData) return res.status(404).json({ error: "Client not found" });
    
//     const analysisReport = await portfolioService.analyzePortfolioData(clientData.funds, clientData.currency);
//     res.json(analysisReport);
//   } catch (err) {
//     console.error("Analysis error:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// app.post("/api/stock/evaluate", async (req, res) => {
//   try {
//     const { stockSymbol, parameters } = req.body;
    
//     if (!stockSymbol || !parameters) {
//       return res.status(400).json({ message: "Missing stockSymbol or parameters" });
//     }
    
//     // Now using async evaluateStockData
//     const analysisResult = await evaluateStockData(parameters);
    
//     return res.status(200).json({
//       stockSymbol,
//       parameters,
//       feedback: analysisResult.feedback,
//       summary: analysisResult.summary,
//     });
//   } catch (error) {
//     console.error("Error during stock evaluation:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const portfolioService = require("./services/portfolioService");
const { evaluateStockData } = require("./services/stockService");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB URIs
const MONGO_URI_CLIENTS = "mongodb+srv://harshithsai525_db_user:QoAbFygkPbsHBgdN@cluster0.twkrfkz.mongodb.net/clientdb?retryWrites=true&w=majority&appName=Cluster0";
const MONGO_URI_STOCKS = "mongodb+srv://harshithsai525_db_user:QoAbFygkPbsHBgdN@cluster0.twkrfkz.mongodb.net/stocksdb?retryWrites=true&w=majority&appName=Cluster0";

// Create separate mongoose connections
const clientConn = mongoose.createConnection(MONGO_URI_CLIENTS, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
clientConn.on("error", console.error.bind(console, "Client DB connection error:"));
clientConn.once("open", () => {
  console.log("Connected to Client Portfolio MongoDB");
});

const stockConn = mongoose.createConnection(MONGO_URI_STOCKS, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
stockConn.on("error", console.error.bind(console, "Stock DB connection error:"));
stockConn.once("open", () => {
  console.log("Connected to Stocks MongoDB");
});

// Schemas
const FundSchema = new mongoose.Schema(
  {
    fundCode: String,
    amount: Number,
    holdings: { type: Map, of: Number },
    sectors: { type: Map, of: Number },
  },
  { _id: false }
);

const ClientSchema = new mongoose.Schema({
  clientId: { type: String, required: true, unique: true },
  currency: String,
  funds: [FundSchema],
});
const Client = clientConn.model("Client", ClientSchema);

const StockSchema = new mongoose.Schema(
  {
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
  },
  { collection: "stocks" }
);
const Stock = stockConn.model("Stock", StockSchema);

// Routes
app.get("/api/portfolio", async (req, res) => {
  const { clientId } = req.query;
  if (!clientId) return res.status(400).json({ error: "Missing clientId" });

  try {
    const clientData = await Client.findOne({ clientId }, { _id: 0 }).lean();
    if (!clientData) return res.status(404).json({ error: "Client not found" });
    res.json(clientData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/portfolio/analysis", async (req, res) => {
  const { clientId } = req.query;
  if (!clientId) return res.status(400).json({ error: "Missing clientId" });

  try {
    const clientData = await Client.findOne({ clientId }, { _id: 0 }).lean();
    if (!clientData) return res.status(404).json({ error: "Client not found" });

    const analysisReport = await portfolioService.analyzePortfolioData(clientData.funds, clientData.currency);
    res.json(analysisReport);
  } catch (err) {
    console.error("Analysis error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/stock", async (req, res) => {
  const { stockSymbol } = req.query;
  if (!stockSymbol) return res.status(400).json({ error: "Missing stockSymbol" });

  try {
    const symbolUpper = stockSymbol.trim().toUpperCase();
    const stockData = await Stock.findOne({ stockSymbol: symbolUpper }).lean();
    if (!stockData) return res.status(404).json({ error: `Stock ${stockSymbol} not found` });
    res.json(stockData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/stock/evaluate", async (req, res) => {
  try {
    const { stockSymbol, parameters } = req.body;

    if (!stockSymbol || !parameters) {
      return res.status(400).json({ message: "Missing stockSymbol or parameters" });
    }

    const analysisResult = evaluateStockData(parameters);

    return res.status(200).json({
      stockSymbol,
      parameters,
      feedback: analysisResult.feedback,
      summary: analysisResult.summary,
    });
  } catch (error) {
    console.error("Error during stock evaluation:", error);
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


