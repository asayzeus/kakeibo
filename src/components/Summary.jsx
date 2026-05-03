const fmt = (n) => n.toLocaleString('ja-JP')

export default function Summary({ income, expense, filterMonth, onMonthChange }) {
  const balance = income - expense

  return (
    <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#4a5568' }}>月次サマリー</h2>
        <input
          type="month"
          value={filterMonth}
          onChange={(e) => onMonthChange(e.target.value)}
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            padding: '6px 10px',
            fontSize: '14px',
            color: '#4a5568',
            cursor: 'pointer',
          }}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
        <SummaryCard label="収入" amount={income} color="#48bb78" bg="#f0fff4" icon="↑" />
        <SummaryCard label="支出" amount={expense} color="#fc8181" bg="#fff5f5" icon="↓" />
        <SummaryCard
          label="残高"
          amount={balance}
          color={balance >= 0 ? '#4299e1' : '#e53e3e'}
          bg={balance >= 0 ? '#ebf8ff' : '#fff5f5'}
          icon="="
        />
      </div>
    </div>
  )
}

function SummaryCard({ label, amount, color, bg, icon }) {
  return (
    <div style={{
      background: bg,
      borderRadius: '10px',
      padding: '14px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '20px', color, fontWeight: '700', marginBottom: '4px' }}>{icon}</div>
      <div style={{ fontSize: '12px', color: '#718096', marginBottom: '6px' }}>{label}</div>
      <div style={{ fontSize: '18px', fontWeight: '700', color }}>
        ¥{amount.toLocaleString('ja-JP')}
      </div>
    </div>
  )
}
