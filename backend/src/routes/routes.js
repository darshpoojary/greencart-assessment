const express = require('express');
const router = express.Router();
const Route = require('../models/Route');
const auth = require('../utils/authMiddleware');

router.get('/', auth, async (req,res)=> {
  const list = await Route.find();
  res.json(list);
});

router.post('/', auth, async (req,res)=> {
  try{
    const r = new Route(req.body);
    await r.save();
    res.status(201).json(r);
  } catch(err){ res.status(400).json({error:err.message}); }
});

router.put('/:id', auth, async (req,res)=> {
  const r = await Route.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(r);
});

router.delete('/:id', auth, async (req,res)=> {
  await Route.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

module.exports = router;
