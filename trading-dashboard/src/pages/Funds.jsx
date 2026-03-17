import React from 'react';

export default function Funds({ trades, initialCapital }) {
  // --- CALCULATIONS ---
  const totalTrades = trades.length;
  
  // Unique days with entries
  const totalDays = [...new Set(trades.map(t => t.timestamp?.split(',')[0]))].length;

  const buyTrades = trades.filter(t => t.type === 'BUY').length;
  const sellTrades = trades.filter(t => t.type === 'SELL').length;
  
  const profitTrades = trades.filter(t => parseFloat(t.amount) > 0).length;
  const lossTrades = trades.filter(t => parseFloat(t.amount) < 0).length;

  const totalPnL = trades.reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const currentBalance = initialCapital + totalPnL;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ color: '#0f172a', marginBottom: '30px', fontWeight: '800' }}>💰 Capital & Statistics</h2>

      {/* PRIMARY BALANCE CARDS */}
      <div style={mainGrid}>
        <div style={{ ...statCard, borderTop: '6px solid #64748b' }}>
          <span style={labelStyle}>Initial Balance</span>
          <h2 style={valueStyle}>₹{initialCapital.toLocaleString('en-IN')}</h2>
        </div>
        <div style={{ ...statCard, borderTop: '6px solid #2563eb' }}>
          <span style={labelStyle}>Current Balance</span>
          <h2 style={{ ...valueStyle, color: '#2563eb' }}>₹{currentBalance.toLocaleString('en-IN')}</h2>
        </div>
        <div style={{ ...statCard, borderTop: `6px solid ${totalPnL >= 0 ? '#10b981' : '#ef4444'}` }}>
          <span style={labelStyle}>Total Net P&L</span>
          <h2 style={{ ...valueStyle, color: totalPnL >= 0 ? '#10b981' : '#ef4444' }}>
            {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toLocaleString('en-IN')}
          </h2>
        </div>
      </div>

      {/* SECONDARY STATS GRID */}
      <div style={secondaryGrid}>
        <div style={smallCard}>
          <span style={labelStyle}>Total Days Active</span>
          <div style={smallValue}>{totalDays} Days</div>
        </div>
        <div style={smallCard}>
          <span style={labelStyle}>Total Trades</span>
          <div style={smallValue}>{totalTrades}</div>
        </div>
        <div style={smallCard}>
          <span style={labelStyle}>Execution Split</span>
          <div style={splitText}>
            <span style={{ color: '#059669' }}>BUY: {buyTrades}</span> | <span style={{ color: '#dc2626' }}>SELL: {sellTrades}</span>
          </div>
        </div>
        <div style={smallCard}>
          <span style={labelStyle}>Outcome Split</span>
          <div style={splitText}>
            <span style={{ color: '#059669' }}>Wins: {profitTrades}</span> | <span style={{ color: '#dc2626' }}>Loss: {lossTrades}</span>
          </div>
        </div>
      </div>

      {/* DISCIPLINE NOTE */}
      <div style={footerNote}>
        <strong>Account Health:</strong> {currentBalance < initialCapital ? "⚠️ Drawdown detected. Tighten risk control." : "✅ Account in growth. Maintain discipline."}
      </div>
    </div>
  );
}

// --- STYLES ---

const mainGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '25px',
  marginBottom: '40px'
};

const secondaryGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '20px'
};

const statCard = {
  backgroundColor: '#ffffff',
  padding: '25px',
  borderRadius: '16px',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
  textAlign: 'center'
};

const smallCard = {
  backgroundColor: '#ffffff',
  padding: '20px',
  borderRadius: '12px',
  border: '1px solid #e2e8f0',
  textAlign: 'center'
};

const labelStyle = {
  fontSize: '12px',
  fontWeight: '800',
  color: '#64748b',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: '10px'
};

const valueStyle = {
  fontSize: '32px',
  margin: 0,
  fontWeight: '900'
};

const smallValue = {
  fontSize: '24px',
  fontWeight: '800',
  color: '#0f172a'
};

const splitText = {
  fontSize: '16px',
  fontWeight: '700',
  marginTop: '5px'
};

const footerNote = {
  marginTop: '40px',
  padding: '20px',
  borderRadius: '12px',
  backgroundColor: '#f8fafc',
  borderLeft: '4px solid #0f172a',
  color: '#475569',
  fontSize: '15px'
};