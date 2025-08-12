import React, {useEffect, useState} from 'react';
import api from '../services/api';

export default function Drivers(){
  const [list, setList] = useState([]);
  const [name, setName] = useState('');
  useEffect(()=>{ load(); }, []);
  async function load(){ 
    try{
      const r = await api.get('/api/drivers'); setList(r.data);
    }catch(e){ setList([]); }
  }
  async function add(){ await api.post('/api/drivers', { name }); setName(''); load(); }
  async function remove(id){ await api.delete('/api/drivers/' + id); load(); }

  return (
    <div style={{padding:20}}>
      <h2>Drivers</h2>
      <div>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="name"/>
        <button onClick={add}>Add</button>
      </div>
      <ul>{list.map(d=> <li key={d._id}>{d.name} <button onClick={()=>remove(d._id)}>Delete</button></li>)}</ul>
    </div>
  )
}
