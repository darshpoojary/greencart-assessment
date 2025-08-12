const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  order_id: String,
  value_rs: Number,
  route_id: String,
  route_ref: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', default: null },
  delivery_timestamp: Date,
  assigned_driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver', default: null }
});
module.exports = mongoose.model('Order', OrderSchema);
