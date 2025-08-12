const express = require('express');
const router = express.Router();
const auth = require('../utils/authMiddleware');
const SimResult = require('../models/SimulationResult');

router.get('/', auth, async (req,res) => {
  const sims = await SimResult.find().sort({timestamp:-1}).limit(50);
  res.json(sims);
});

router.get('/latest', auth, async (req,res) => {
  const s = await SimResult.findOne().sort({timestamp:-1});
  res.json(s);
});

module.exports = router;
