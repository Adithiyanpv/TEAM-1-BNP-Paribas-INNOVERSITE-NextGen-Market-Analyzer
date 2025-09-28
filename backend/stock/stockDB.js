const mongoose = require('mongoose');
require('dotenv').config();

const stockMongoUrl = "mongodb+srv://Market:market@nextgen.um9ctzj.mongodb.net/clientfunds?retryWrites=true&w=majority&appName=nextgenmongodb+srv://harshithsai525_db_user:QoAbFygkPbsHBgdN@cluster0.twkrfkz.mongodb.net/clientdb?retryWrites=true&w=majority&appName=Cluster0"; // Separate env var for stock DB

const connectStockDB = async () => {
  try {
    // Create a new separate connection instance
    const connection = await mongoose.createConnection(stockMongoUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to Stock MongoDB');

    return connection;
  } catch (error) {
    console.error('Error connecting to Stock MongoDB', error);
    process.exit(1);
  }
};

module.exports = connectStockDB;
