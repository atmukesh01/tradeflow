import { useState } from 'react';

export default function Login({ setAuth }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    // For now, simple check. Later connect to /api/login
    if (user === 'Mukesh' && pass === '7576') {
      setAuth(true);
    } else {
      alert("Wrong Credentials");
    }
  };

  return (
    <div style={loginContainer}>
      <div style={loginCard}>
        <h2 style={{ color: '#2563eb' }}>TRADEFLOW ACCESS</h2>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="text" placeholder="Username" style={inputStyle} onChange={e => setUser(e.target.value)} />
          <input type="password" placeholder="Password" style={inputStyle} onChange={e => setPass(e.target.value)} />
          <button type="submit" style={btnStyle}>Login to Journal</button>
        </form>
      </div>
    </div>
  );
}

const loginContainer = { height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#0f172a' };
const loginCard = { background: 'white', padding: '40px', borderRadius: '20px', textAlign: 'center', width: '350px' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' };
const btnStyle = { padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };