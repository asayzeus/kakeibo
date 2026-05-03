export default function Header() {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
      padding: '20px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    }}>
      <span style={{ fontSize: '28px' }}>📒</span>
      <div>
        <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', margin: 0 }}>家計簿</h1>
        <p style={{ fontSize: '12px', opacity: 0.8, margin: 0 }}>収支を記録して、お金の流れを把握しよう</p>
      </div>
    </header>
  )
}
