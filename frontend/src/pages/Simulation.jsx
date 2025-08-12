import React, {useState} from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Simulation(){
  const [drivers, setDrivers] = useState(3);
  const [start, setStart] = useState('09:00');
  const [maxHours, setMaxHours] = useState(8);
  const nav = useNavigate();

  async function run(e){
    e.preventDefault();
    try {
      await api.post('/api/simulation', { availableDrivers: Number(drivers), start_time: start, max_hours: Number(maxHours) });
      alert('Simulation finished. Redirecting to Dashboard');
      nav('/');
    } catch(err){ alert('Simulation error: ' + (err.response?.data?.error || err.message)); }
  }

  return (
    <div style={{padding:20}}>
      <h2>Run Simulation</h2>
      <form onSubmit={run}>
        <div><label>Available drivers: <input type="number" value={drivers} onChange={e=>setDrivers(e.target.value)} /></label></div>
        <div><label>Start time: <input type="time" value={start} onChange={e=>setStart(e.target.value)} /></label></div>
        <div><label>Max hours per driver: <input type="number" value={maxHours} onChange={e=>setMaxHours(e.target.value)} /></label></div>
        <button type="submit">Run Simulation</button>
      </form>
    </div>
  )
}
