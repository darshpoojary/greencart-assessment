const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const auth = require('../utils/authMiddleware');

router.get('/', auth, async (req,res) => {
  const drivers = await Driver.find();
  res.json(drivers);
});

router.post('/', auth, async (req,res) => {
  try {
    const d = new Driver(req.body);
    await d.save();
    res.status(201).json(d);
  } catch(err){ res.status(400).json({error:err.message}); }
});

router.put('/:id', auth, async (req,res) => {
  try {
    const d = await Driver.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(d);
  } catch(err){ res.status(400).json({error:err.message}); }
});

router.delete('/:id', auth, async (req,res) => {
  await Driver.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

module.exports = router;
