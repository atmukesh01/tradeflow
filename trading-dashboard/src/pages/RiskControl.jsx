import React from 'react';

export default function RiskControl({ trades }) {
  // 1. Get today's date in the same format as your trade timestamps
  const todayDate = new Date().toLocaleDateString('en-IN');

  // 2. Filter trades that happened today and calculate total P&L
  const dailyPnL = trades
    .filter(t => t.timestamp.includes(todayDate))
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);

  // 3. Define Limits
  const PROFIT_LIMIT = 4000;
  const LOSS_LIMIT = -2000;

  // 4. Determine if an alert is needed
  const isTargetMet = dailyPnL >= PROFIT_LIMIT;
  const isStopLossMet = dailyPnL <= LOSS_LIMIT;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#1e293b', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
        🛡️ Risk Control Center
      </h2>

      {/* DYNAMIC ALERT BOX */}
      {(isTargetMet || isStopLossMet) && (
        <div style={{
          backgroundColor: isTargetMet ? '#ecfdf5' : '#fef2f2',
          border: `3px solid ${isTargetMet ? '#10b981' : '#ef4444'}`,
          padding: '30px',
          borderRadius: '16px',
          textAlign: 'center',
          marginBottom: '30px',
          animation: 'pulse 2s infinite'
        }}>
          <h1 style={{ color: isTargetMet ? '#065f46' : '#991b1b', margin: '0 0 10px 0', fontSize: '32px' }}>
            {isTargetMet ? '🎉 GOAL REACHED' : '🛑 LIMIT HIT'}
          </h1>
          <p style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b' }}>
            Close the day, it is enough.
          </p>
          <p style={{ fontSize: '16px', fontStyle: 'italic', color: '#64748b', marginTop: '10px' }}>
            "Remember what happened last time."
          </p>
        </div>
      )}

      {/* DAILY STATS CARD */}
      <div style={statsGrid}>
        <div style={statBox}>
          <span style={labelStyle}>Today's Realized P&L</span>
          <h2 style={{ color: dailyPnL >= 0 ? '#10b981' : '#ef4444', margin: 0 }}>
            ₹{dailyPnL.toLocaleString('en-IN')}
          </h2>
        </div>
        
        <div style={statBox}>
          <span style={labelStyle}>Daily Discipline Status</span>
          <h3 style={{ margin: 0 }}>
            {(!isTargetMet && !isStopLossMet) ? '✅ Trading Active' : '❌ Session Closed'}
          </h3>
        </div>
      </div>

      <div style={ruleCard}>
        <h3>Your Rules:</h3>
        <ul>
          <li><strong>Max Daily Profit:</strong> ₹4,000 (Greed Control)</li>
          <li><strong>Max Daily Loss:</strong> ₹2,000 (Capital Protection)</li>
          <li><strong>Discipline:</strong> When the alert shows, the laptop stays shut.</li>
        </ul>
      </div>
    </div>
  );
}

// --- STYLES ---
const statsGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' };
const statBox = { backgroundColor: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' };
const labelStyle = { fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' };
const ruleCard = { backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', borderLeft: '5px solid #2563eb' };