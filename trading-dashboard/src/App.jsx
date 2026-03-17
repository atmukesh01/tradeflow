import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Entry from './pages/Entry';
import PnL from './pages/PnL';
import RiskControl from './pages/RiskControl';
import Funds from './pages/Funds'; // Import the new Funds page
import Login from './pages/login'; 

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [initialCapital] = useState(80000);
  const [capital, setCapital] = useState(80000);
  const [trades, setTrades] = useState([]);

  // Recalculate Balance whenever trades change
  useEffect(() => {
    const totalPnL = trades.reduce((acc, trade) => acc + parseFloat(trade.amount), 0);
    setCapital(initialCapital + totalPnL);
  }, [trades, initialCapital]);

  const addTrade = (newTrade) => {
    setTrades([newTrade, ...trades]);
  };

  const removeTrade = (id) => {
    if (window.confirm("Are you sure you want to remove this trade entry?")) {
      setTrades(trades.filter(trade => trade.id !== id));
    }
  };

  const handleLogout = () => setIsAuthenticated(false);

  // --- RISK ALERT LOGIC ---
  const todayDate = new Date().toLocaleDateString('en-IN');
  const dailyPnL = trades
    .filter(t => t.timestamp && t.timestamp.includes(todayDate))
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);

  const isTargetMet = dailyPnL >= 4000;
  const isStopLossMet = dailyPnL <= -2000;

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: '"Inter", sans-serif' }}>
        
        {!isAuthenticated ? (
          <Routes><Route path="*" element={<Login setAuth={setIsAuthenticated} />}/></Routes>
        ) : (
          <>
            {/* TOP NAVIGATION BAR */}
            <nav style={navStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                <h2 style={{ margin: 0, color: '#2563eb', letterSpacing: '-1px', fontWeight: '800' }}>
                  TRADE<span style={{ color: '#0f172a' }}>FLOW</span>
                </h2>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <Link to="/entry" style={linkStyle}>➕ Entry</Link>
                  <Link to="/pnl" style={linkStyle}>📊 Analytics</Link>
                  <Link to="/funds" style={linkStyle}>💰 Funds</Link>
                  <Link to="/risk" style={linkStyle}>🛡️ Risk</Link>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={balanceBadge}>
                  <span style={{ fontSize: '13px', opacity: 0.8, fontWeight: '600' }}>Balance:</span>
                  <span style={{ fontSize: '18px', fontWeight: 'bold' }}>₹{capital.toLocaleString('en-IN')}</span>
                </div>
                <button onClick={handleLogout} style={logoutBtn}>Exit</button>
              </div>
            </nav>

            {/* GLOBAL RISK ALERT */}
            {(isTargetMet || isStopLossMet) && (
              <div style={isTargetMet ? profitAlertStyle : lossAlertStyle}>
                <strong>{isTargetMet ? "🎯 TARGET ACHIEVED!" : "🛑 STOP TRADING!"}</strong> 
                &nbsp; Today's P&L: ₹{dailyPnL.toLocaleString('en-IN')}. Close the day, it is enough. 
                <span style={{display:'block', fontSize:'12px', fontWeight:'normal'}}>Remember what happened last time. This is the end.</span>
              </div>
            )}

            {/* MAIN CONTENT AREA */}
            <main style={{ padding: '40px 10%' }}>
              <Routes>
                <Route path="/" element={<Navigate to="/entry" />} />
                
                {/* Fixed: Passing trades prop to Entry to prevent lockdown crash */}
                <Route path="/entry" element={
                   <Entry onAddTrade={addTrade} trades={trades} /> 
                } />
                
                <Route path="/pnl" element={
                  <PnL trades={trades} capital={initialCapital} onRemoveTrade={removeTrade} />
                } />

                <Route path="/funds" element={
                  <Funds trades={trades} initialCapital={initialCapital} />
                } />

                <Route path="/risk" element={
                  <RiskControl trades={trades} />
                } />
              </Routes>
            </main>
          </>
        )}
      </div>
    </Router>
  );
}

// --- STYLES ---
const navStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 10%', backgroundColor: '#ffffff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid #e2e8f0' };
const linkStyle = { textDecoration: 'none', color: '#475569', fontWeight: '600', fontSize: '15px', transition: '0.2s ease' };
const balanceBadge = { backgroundColor: '#0f172a', color: '#ffffff', padding: '10px 24px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' };
const logoutBtn = { backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', padding: '10px 18px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' };
const alertBase = { padding: '15px', textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '16px', position: 'relative', zIndex: 99 };
const profitAlertStyle = { ...alertBase, backgroundColor: '#059669' }; 
const lossAlertStyle = { ...alertBase, backgroundColor: '#dc2626' };

export default App;