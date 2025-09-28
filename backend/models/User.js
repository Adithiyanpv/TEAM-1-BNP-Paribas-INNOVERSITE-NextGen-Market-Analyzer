const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  clientId: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Plain text password for now
  currency: String,
  funds: [
    {
      fundCode: String,
      amount: Number,
      holdings: mongoose.Schema.Types.Mixed, // Object with dynamic keys
      sectors: mongoose.Schema.Types.Mixed,
    },
  ],
});

module.exports = mongoose.model("User", UserSchema);
