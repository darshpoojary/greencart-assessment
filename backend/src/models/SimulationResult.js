const mongoose = require('mongoose');
const SimSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  inputs: Object,
  results: Object
});
module.exports = mongoose.model('SimulationResult', SimSchema);
