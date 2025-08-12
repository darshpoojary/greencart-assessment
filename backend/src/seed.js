require('dotenv').config();
const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
const Driver = require('./models/Driver');
const Route = require('./models/Route');
const Order = require('./models/Order');

async function connect() {
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
}

function readCSV(filePath) {
  return new Promise((resolve, reject) => {
    const rows = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', data => rows.push(data))
      .on('end', () => resolve(rows))
      .on('error', err => reject(err));
  });
}

async function seed() {
  await connect();
  console.log('Connected to DB for seeding');

  // Drivers
  const driversRows = await readCSV(__dirname + '/seed-data/drivers.csv');
  await Driver.deleteMany({});
  for(const r of driversRows) {
    let arr = [];
    if(r.past_week_hours) {
      arr = r.past_week_hours.includes('|') ? r.past_week_hours.split('|') : (r.past_week_hours.includes(',') ? r.past_week_hours.split(',') : [r.past_week_hours]);
      arr = arr.map(x=> Number(x.trim()||0));
    }
    await Driver.create({
      name: r.name || r.driver_name || '',
      current_shift_hours: Number(r.shift_hours || r.current_shift_hours || 0),
      past_7_days_hours: arr
    });
  }

  // Routes
  const routesRows = await readCSV(__dirname + '/seed-data/routes.csv');
  await Route.deleteMany({});
  for(const r of routesRows) {
    await Route.create({
      route_id: r.route_id || r.id || '',
      distance_km: Number(r.distance_km || r.distance || 0),
      traffic_level: r.traffic_level || r.traffic || 'Low',
      base_time_min: Number(r.base_time_min || r.base_time || 0)
    });
  }

  // Orders
  const ordersRows = await readCSV(__dirname + '/seed-data/orders.csv');
  await Order.deleteMany({});
  for(const r of ordersRows) {
    await Order.create({
      order_id: r.order_id || r.id || '',
      value_rs: Number(r.value_rs || r.value || 0),
      route_id: r.route_id || r.assigned_route || '',
      delivery_timestamp: r.delivery_time ? parseDeliveryTime(r.delivery_time) : null
    });
  }

  console.log('Seeding complete');
  process.exit(0);
}

function parseDeliveryTime(t) {
  // t like "01:47" or "1:47" => parse to today's date with that time
  const [hh,mm] = t.split(':').map(s=>Number(s));
  const d = new Date();
  d.setHours(hh, mm, 0, 0);
  return d;
}

seed().catch(err => { console.error(err); process.exit(1); });
