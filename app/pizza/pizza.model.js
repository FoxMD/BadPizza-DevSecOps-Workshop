const mongoose = require('mongoose');

const PizzaOrderSchema = new mongoose.Schema({
  username: { type: String, required: true },          // BAD: nicht aus Session
  ingredients: [{ type: String }],
  priceQuote: { type: Number },                         // BAD: client trusted
  paymentToken: { type: String },                       // BAD: replayable
  status: [{
    station: String,
    doneBy: String,
    at: Date
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PizzaOrder', PizzaOrderSchema);