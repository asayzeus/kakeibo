const CATEGORY_ICONS = {
  給与: '💼', ボーナス: '🎉', 副業: '💻', 投資: '📈', その他収入: '💰',
  食費: '🍽️', 住居費: '🏠', 光熱費: '💡', 通信費: '📱', 交通費: '🚃',
  医療費: '🏥', 娯楽費: '🎮', 衣服費: '👕', 日用品: '🛒', その他支出: '📦',
}

export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div style={{
        background: '#fff',
        borderRadius: '12px',
        padding: '40px 20px',
        textAlign: 'center',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        color: '#a0aec0',
      }}>
        <div style={{ fontSize: '40px', marginBottom: '12px' }}>📭</div>
        <p style={{ fontSize: '15px' }}>この月の取引はまだありません</p>
      </div>
    )
  }

  return (
    <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #edf2f7' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#4a5568' }}>
          取引一覧 <span style={{ fontSize: '13px', color: '#a0aec0', fontWeight: '400' }}>({transactions.length}件)</span>
        </h2>
      </div>
      <ul style={{ listStyle: 'none', maxHeight: '480px', overflowY: 'auto' }}>
        {transactions.map((t, i) => (
          <li
            key={t.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 20px',
              borderBottom: i < transactions.length - 1 ? '1px solid #edf2f7' : 'none',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#f7fafc')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: t.type === 'income' ? '#f0fff4' : '#fff5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              flexShrink: 0,
            }}>
              {CATEGORY_ICONS[t.category] || '📄'}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3748' }}>{t.category}</div>
              <div style={{ fontSize: '12px', color: '#a0aec0' }}>
                {t.date}{t.memo ? ` · ${t.memo}` : ''}
              </div>
            </div>

            <div style={{
              fontSize: '16px',
              fontWeight: '700',
              color: t.type === 'income' ? '#48bb78' : '#fc8181',
              flexShrink: 0,
            }}>
              {t.type === 'income' ? '+' : '-'}¥{t.amount.toLocaleString('ja-JP')}
            </div>

            <button
              onClick={() => onDelete(t.id)}
              title="削除"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#cbd5e0',
                fontSize: '18px',
                padding: '4px',
                borderRadius: '4px',
                lineHeight: 1,
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.target.style.color = '#e53e3e')}
              onMouseLeave={(e) => (e.target.style.color = '#cbd5e0')}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
