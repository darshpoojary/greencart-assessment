function simulate(orders, routesMap, drivers, options = {}) {
  const perKmBase = 5;
  const highTrafficSurcharge = 2;
  const results = { totalProfit:0, totalFuel:0, onTime:0, late:0, total:0, perOrder:[] };

  let di = 0;
  for(const ord of orders) {
    results.total++;
    const route = routesMap[ord.route_id] || routesMap[String(ord.route_id)] || null;
    if(!route) continue;

    const driver = drivers.length ? drivers[di % drivers.length] : null;
    di++;

    const lastDayHours = (driver && driver.past_7_days_hours && driver.past_7_days_hours.length) ? driver.past_7_days_hours.slice(-1)[0] : 0;
    let deliveryTimeMin = Number(route.base_time_min);
    if(lastDayHours > 8) deliveryTimeMin *= 1.3; // time increases by 30% if worked >8 hours previous day

    const isLate = deliveryTimeMin > (Number(route.base_time_min) + 10);
    const penalty = isLate ? 50 : 0;
    const bonus = (Number(ord.value_rs) > 1000 && !isLate) ? Number(ord.value_rs) * 0.10 : 0;
    const perKm = perKmBase + (route.traffic_level === 'High' ? highTrafficSurcharge : 0);
    const fuelCost = perKm * Number(route.distance_km);
    const orderProfit = Number(ord.value_rs) + bonus - penalty - fuelCost;

    results.totalProfit += orderProfit;
    results.totalFuel += fuelCost;
    if(isLate) results.late++; else results.onTime++;
    results.perOrder.push({ order_id: ord.order_id, orderProfit, isLate, bonus, penalty, fuelCost, deliveryTimeMin });
  }

  results.efficiency = results.total ? (results.onTime / results.total) * 100 : 0;
  return results;
}

module.exports = { simulate };
