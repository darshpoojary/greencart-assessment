import React, {useEffect, useState} from 'react';
import api from '../services/api';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const [latest, setLatest] = useState(null);

  useEffect(()=>{ async function f(){ 
    try{
      const r = await api.get('/api/simulations/latest');
      setLatest(r.data);
    }catch(e){ setLatest(null); }
  } f(); }, []);

  if(!latest) return <div>Loading or no simulations yet. Run a simulation first.</div>;
  const res = latest.results;
  const pieData = [{name:'On-time', value: res.onTime}, {name:'Late', value: res.late}];
  const fuelData = [{name:'Fuel', fuel: res.totalFuel}];

  return (
    <div style={{padding:20}}>
      <h2>Dashboard</h2>
      <div>Total Profit: ₹{Math.round(res.totalProfit)}</div>
      <div>Efficiency: {res.efficiency.toFixed(2)}%</div>
      <div style={{display:'flex', gap:40}}>
        <PieChart width={200} height={200}><Pie dataKey="value" data={pieData} cx="50%" cy="50%" outerRadius={60}>
          {pieData.map((_,i)=><Cell key={i} fill={i===0?'#4caf50':'#f44336'} />)}
        </Pie></PieChart>
        <BarChart width={300} height={200} data={fuelData}><XAxis dataKey="name"/><YAxis/><Bar dataKey="fuel" /></BarChart>
      </div>
      <div style={{marginTop:20}}><Link to="/simulation">Run Simulation</Link> | <Link to="/drivers">Drivers</Link></div>
    </div>
  );
}
