const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../utils/authMiddleware');

router.get('/', auth, async (req,res) => {
  const list = await Order.find();
  res.json(list);
});

router.post('/', auth, async (req,res) => {
  try{
    const o = new Order(req.body);
    await o.save();
    res.status(201).json(o);
  } catch(err){ res.status(400).json({error:err.message}); }
});

router.put('/:id', auth, async (req,res) => {
  const o = await Order.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(o);
});

router.delete('/:id', auth, async (req,res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

module.exports = router;
