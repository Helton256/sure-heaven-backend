const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema({
  name: String,
  email: String,
  donationType: String,
  amount: Number
}, { timestamps: true });

module.exports = mongoose.model("Donation", DonationSchema);
