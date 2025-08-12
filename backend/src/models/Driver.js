const mongoose = require('mongoose');
const DriverSchema = new mongoose.Schema({
  name: {type: String, required: true},
  current_shift_hours: {type: Number, default: 0},
  past_7_days_hours: {type: [Number], default: []}
});
module.exports = mongoose.model('Driver', DriverSchema);
