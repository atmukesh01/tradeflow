import { useState, useEffect } from 'react';

export default function Entry({ onAddTrade }) {
  const [formData, setFormData] = useState({
    type: 'BUY', 
    lotSize: 0.01, 
    pips: 0, 
    amount: 0, 
    status: 'Profit'
  });

  // AUTO-FILL LOGIC: (Lot Size / 0.01) * (Pips * 10)
  useEffect(() => {
    const calculatedAmount = (formData.lotSize / 0.01) * (formData.pips * 10);
    setFormData(prev => ({ ...prev, amount: Math.round(calculatedAmount) }));
  }, [formData.lotSize, formData.pips]);

  // Adjust Lot (Locked between 0.01 and 0.02)
  const adjustLot = (val) => {
    setFormData(prev => ({
      ...prev,
      lotSize: Math.min(0.02, Math.max(0.01, parseFloat((prev.lotSize + val).toFixed(2))))
    }));
  };

  // Adjust Pips via Button
  const adjustPips = (val) => {
    setFormData(prev => ({
      ...prev,
      pips: Math.min(500, Math.max(0, prev.pips + val))
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tradeEntry = {
      ...formData,
      id: Date.now(),
      timestamp: new Date().toLocaleString('en-IN'),
      amount: formData.status === 'Loss' ? -Math.abs(formData.amount) : Math.abs(formData.amount)
    };
    onAddTrade(tradeEntry);
    alert("🚀 Trade Recorded in Ledger!");
    
    // Optional: Reset pips after submission
    setFormData(prev => ({ ...prev, pips: 0 }));
  };

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto' }}>
      <div style={cardStyle}>
        <div style={{ marginBottom: '30px', borderBottom: '2px solid #f1f5f9', paddingBottom: '15px' }}>
          <h2 style={{ margin: 0, color: '#0f172a', fontSize: '28px' }}>Trade Execution Terminal</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={gridContainer}>
            
            {/* Order Type */}
            <div style={inputGroup}>
              <label style={labelStyle}>Order Type</label>
              <select 
                style={{ ...inputStyle, color: formData.type === 'BUY' ? '#059669' : '#dc2626', fontWeight: 'bold' }} 
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option value="BUY">🟢 BUY / LONG</option>
                <option value="SELL">🔴 SELL / SHORT</option>
              </select>
            </div>

            {/* Lot Size */}
            <div style={inputGroup}>
              <label style={labelStyle}>Lot Size (Fixed 0.01-0.02)</label>
              <div style={counterContainer}>
                <button type="button" onClick={() => adjustLot(-0.01)} style={minusBtn}>−</button>
                <span style={{ ...displayValue, color: '#2563eb' }}>{formData.lotSize.toFixed(2)}</span>
                <button type="button" onClick={() => adjustLot(0.01)} style={plusBtn}>+</button>
              </div>
            </div>

            {/* Pips */}
            <div style={inputGroup}>
              <label style={labelStyle}>Pips Captured</label>
              <div style={counterContainer}>
                <button type="button" onClick={() => adjustPips(-1)} style={minusBtn}>−</button>
                <input 
                  type="number" 
                  value={formData.pips} 
                  min="0"
                  max="500"
                  onChange={(e) => setFormData({...formData, pips: parseInt(e.target.value) || 0})}
                  style={pipsInputStyle}
                />
                <button type="button" onClick={() => adjustPips(1)} style={plusBtn}>+</button>
              </div>
            </div>

            {/* Result Selection */}
            <div style={inputGroup}>
              <label style={labelStyle}>Trade Result</label>
              <select 
                style={{ ...inputStyle, color: formData.status === 'Profit' ? '#059669' : '#dc2626', fontWeight: 'bold' }} 
                onChange={e => setFormData({...formData, status: e.target.value})}
              >
                <option value="Profit">PROFIT</option>
                <option value="Loss">LOSS</option>
              </select>
            </div>

            {/* Amount Display */}
            <div style={{ ...inputGroup, gridColumn: 'span 2' }}>
              <label style={{ ...labelStyle, textAlign: 'center', width: '100%' }}>Final P&L Amount</label>
              <div style={amountDisplay}>
                <span style={{ color: '#94a3b8', marginRight: '10px' }}>₹</span>
                <span style={{ color: formData.status === 'Profit' ? '#10b981' : '#ef4444' }}>
                  {formData.amount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <button type="submit" style={buttonStyle}>Post Trade to Analytics</button>
        </form>
      </div>
    </div>
  );
}

// --- STYLES ---
const cardStyle = { backgroundColor: '#ffffff', padding: '40px', borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.2)', border: '1px solid #e2e8f0' };
const gridContainer = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '35px' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '10px' };
const labelStyle = { fontSize: '12px', fontWeight: '900', color: '#475569', textTransform: 'uppercase', letterSpacing: '1px' };
const inputStyle = { padding: '16px', borderRadius: '14px', border: '2px solid #cbd5e1', fontSize: '18px', outline: 'none', backgroundColor: '#f8fafc' };
const counterContainer = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f1f5f9', borderRadius: '14px', padding: '8px', border: '2px solid #e2e8f0' };
const pipsInputStyle = { width: '80px', border: 'none', background: 'transparent', textAlign: 'center', fontSize: '22px', fontWeight: '800', color: '#7c3aed', outline: 'none' };
const displayValue = { fontSize: '22px', fontWeight: '800', minWidth: '60px', textAlign: 'center' };
const controlBtn = { width: '45px', height: '45px', borderRadius: '10px', border: 'none', fontSize: '24px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s' };
const plusBtn = { ...controlBtn, backgroundColor: '#0f172a', color: 'white' };
const minusBtn = { ...controlBtn, backgroundColor: '#e2e8f0', color: '#0f172a' };
const amountDisplay = { padding: '25px', borderRadius: '18px', backgroundColor: '#0f172a', textAlign: 'center', fontSize: '42px', fontWeight: '900', color: 'white' };
const buttonStyle = { width: '100%', padding: '20px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '14px', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.4)' };