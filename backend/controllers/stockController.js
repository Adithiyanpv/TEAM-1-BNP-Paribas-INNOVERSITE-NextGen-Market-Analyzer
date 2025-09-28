const { evaluateStockData } = require('../services/stockService');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const mongoUrl = "mongodb+srv://Market:market@nextgen.um9ctzj.mongodb.net/clientfunds?retryWrites=true&w=majority&appName=nextgenmongodb+srv://harshithsai525_db_user:QoAbFygkPbsHBgdN@cluster0.twkrfkz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"; // Use ONE valid URL only
const dbName = "clientdb"; // Your target database name
const client = new MongoClient(mongoUrl);

const getStockEvaluation = async (req, res) => {
  try {
    const { stockSymbol } = req.body;

    if (!stockSymbol) {
      return res.status(400).json({ message: 'Missing stockSymbol' });
    }

    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('stocks'); // collection name

    const stockData = await collection.findOne({ stockSymbol });
    if (!stockData) {
      return res.status(404).json({ message: 'Stock symbol not found' });
    }

    const parameters = stockData.parameters;
    if (!parameters) {
      return res.status(500).json({ message: 'Stock parameters missing' });
    }

    const analysisResult = await evaluateStockData(parameters);

    res.status(200).json({
      stockSymbol,
      parameters,
      feedback: analysisResult.feedback,
      summary: analysisResult.summary,
    });
  } catch (error) {
    console.error('Error during stock evaluation:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  } finally {
    await client.close();
  }
};

module.exports = {
  getStockEvaluation,
};
