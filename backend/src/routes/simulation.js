const express = require('express');
const router = express.Router();
const auth = require('../utils/authMiddleware');
const RouteModel = require('../models/Route');
const Order = require('../models/Order');
const Driver = require('../models/Driver');
const SimResult = require('../models/SimulationResult');
const { simulate } = require('../utils/simulate');

router.post('/', auth, async (req,res) => {
  const { availableDrivers, start_time, max_hours } = req.body;
  if(!availableDrivers || !start_time || !max_hours) {
    return res.status(400).json({error:'Missing parameters: availableDrivers, start_time, max_hours required'});
  }
  if(availableDrivers <= 0) return res.status(400).json({error:'availableDrivers must be > 0'});

  const routes = await RouteModel.find();
  const orders = await Order.find().lean();
  const driversAll = await Driver.find().lean();
  const drivers = driversAll.slice(0, Math.min(availableDrivers, driversAll.length));

  const routesMap = {};
  for(const r of routes) {
    routesMap[r.route_id || r._id] = r;
    routesMap[String(r._id)] = r;
  }

  const normalizedOrders = orders.map(o => {
    const route_key = o.route_id || o.route_ref || o.assigned_route || '';
    return {...o, route_id: route_key};
  });

  const results = simulate(normalizedOrders, routesMap, drivers, { max_hours });

  await SimResult.create({ inputs: { availableDrivers, start_time, max_hours }, results });
  res.json({ inputs: { availableDrivers, start_time, max_hours }, results });
});

module.exports = router;
