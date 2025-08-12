import React, {useState} from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [u, setU] = useState('manager');
  const [p, setP] = useState('manager123');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await api.post('/api/auth/login', { username: u, password: p });
      localStorage.setItem('token', res.data.token);
      nav('/');
    } catch(err){
      alert('Login failed');
    }
  }

  return (
    <div style={{padding:40}}>
      <h2>Manager Login</h2>
      <form onSubmit={submit}>
        <div><input value={u} onChange={e=>setU(e.target.value)} /></div>
        <div><input type="password" value={p} onChange={e=>setP(e.target.value)} /></div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
