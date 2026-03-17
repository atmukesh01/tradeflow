import React from 'react';

export default function PnL({ trades, capital, onRemoveTrade }) {
  const profits = trades.filter(t => t.amount >= 0);
  const losses = trades.filter(t => t.amount < 0);

  // --- DOWNLOAD CSV LOGIC ---
  const downloadCSV = () => {
    if (trades.length === 0) {
      alert("No trades to export!");
      return;
    }

    // Define CSV Headers
    const headers = ["Date", "Type", "Lot Size", "Pips", "Amount (₹)"];
    
    // Map trades to rows
    const rows = trades.map(t => [
      t.timestamp,
      t.type,
      t.lotSize,
      t.pips,
      t.amount
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    // Create a downloadable link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `TradeFlow_Report_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const calculatePercent = (amt) => ((Math.abs(amt) / capital) * 100).toFixed(2);

  const TradeCard = ({ t, isProfit }) => (
    <div style={isProfit ? profitCardStyle : lossCardStyle}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span style={{ fontWeight: '800', color: isProfit ? '#065f46' : '#991b1b' }}>
            {t.type} | {t.lotSize} Lots
          </span>
          <span style={{ fontSize: '12px', color: '#64748b' }}>{t.timestamp}</span>
        </div>
        <div style={{ fontSize: '22px', fontWeight: '900' }}>
          ₹{Math.abs(t.amount).toLocaleString('en-IN')}
          <span style={{ fontSize: '14px', fontWeight: '500', marginLeft: '8px', opacity: 0.7 }}>
            ({calculatePercent(t.amount)}%)
          </span>
        </div>
        <div style={{ fontSize: '13px', marginTop: '5px', opacity: 0.8 }}>{t.pips} Pips Captured</div>
      </div>
      
      <button 
        onClick={() => onRemoveTrade(t.id)} 
        style={deleteBtnStyle}
        title="Remove Entry"
      >
        🗑️
      </button>
    </div>
  );

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* HEADER WITH DOWNLOAD BUTTON */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: 0, color: '#0f172a' }}>Performance Analytics</h2>
        <button onClick={downloadCSV} style={downloadBtnStyle}>
          📥 Download Sheet (.csv)
        </button>
      </div>

      <div style={{ display: 'flex', gap: '30px' }}>
        {/* PROFIT SIDE */}
        <div style={{ flex: 1 }}>
          <h3 style={{ color: '#059669', borderBottom: '3px solid #059669', paddingBottom: '10px' }}>🟢 GAINS</h3>
          {profits.length === 0 && <p style={emptyMsg}>No profits logged yet.</p>}
          {profits.map(t => <TradeCard key={t.id} t={t} isProfit={true} />)}
        </div>

        {/* LOSS SIDE */}
        <div style={{ flex: 1 }}>
          <h3 style={{ color: '#dc2626', borderBottom: '3px solid #dc2626', paddingBottom: '10px' }}>🔴 LOSSES</h3>
          {losses.length === 0 && <p style={emptyMsg}>No losses logged yet.</p>}
          {losses.map(t => <TradeCard key={t.id} t={t} isProfit={false} />)}
        </div>
      </div>
    </div>
  );
}

// --- STYLES ---
const downloadBtnStyle = {
  backgroundColor: '#0f172a',
  color: 'white',
  border: 'none',
  padding: '12px 20px',
  borderRadius: '10px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: '0.2s'
};

const cardBase = {
  display: 'flex', alignItems: 'center', padding: '20px', borderRadius: '16px',
  marginBottom: '15px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', transition: '0.2s'
};

const profitCardStyle = { ...cardBase, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' };
const lossCardStyle = { ...cardBase, backgroundColor: '#fef2f2', border: '1px solid #fecaca' };

const deleteBtnStyle = {
  backgroundColor: 'transparent', border: 'none', fontSize: '20px', 
  cursor: 'pointer', marginLeft: '15px', padding: '5px', borderRadius: '8px'
};

const emptyMsg = { textAlign: 'center', color: '#94a3b8', marginTop: '20px', fontStyle: 'italic' };