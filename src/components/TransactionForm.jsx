import { useState } from 'react'

const today = () => new Date().toISOString().slice(0, 10)

export default function TransactionForm({ categories, onAdd }) {
  const [type, setType] = useState('expense')
  const [form, setForm] = useState({ date: today(), category: categories.expense[0], amount: '', memo: '' })

  const handleTypeChange = (t) => {
    setType(t)
    setForm((prev) => ({ ...prev, category: categories[t][0] }))
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.amount || Number(form.amount) <= 0) return
    onAdd({ ...form, type, amount: Number(form.amount) })
    setForm({ date: today(), category: categories[type][0], amount: '', memo: '' })
  }

  const isIncome = type === 'income'

  return (
    <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
      <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#4a5568', marginBottom: '16px' }}>取引を追加</h2>

      {/* 収入/支出 切り替え */}
      <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
        {['expense', 'income'].map((t) => (
          <button
            key={t}
            onClick={() => handleTypeChange(t)}
            style={{
              flex: 1,
              padding: '10px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              transition: 'all 0.2s',
              background: type === t ? (t === 'income' ? '#48bb78' : '#fc8181') : '#f7fafc',
              color: type === t ? '#fff' : '#718096',
            }}
          >
            {t === 'income' ? '収入' : '支出'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={labelStyle}>
          日付
          <input type="date" name="date" value={form.date} onChange={handleChange} required style={inputStyle} />
        </label>

        <label style={labelStyle}>
          カテゴリ
          <select name="category" value={form.category} onChange={handleChange} style={inputStyle}>
            {categories[type].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label style={labelStyle}>
          金額（円）
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="例: 3000"
            min="1"
            required
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          メモ（任意）
          <input
            type="text"
            name="memo"
            value={form.memo}
            onChange={handleChange}
            placeholder="例: スーパーで購入"
            style={inputStyle}
          />
        </label>

        <button
          type="submit"
          style={{
            marginTop: '4px',
            padding: '12px',
            border: 'none',
            borderRadius: '8px',
            background: isIncome ? '#48bb78' : '#667eea',
            color: '#fff',
            fontWeight: '700',
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={(e) => (e.target.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.target.style.opacity = '1')}
        >
          追加する
        </button>
      </form>
    </div>
  )
}

const labelStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  fontSize: '13px',
  fontWeight: '600',
  color: '#4a5568',
}

const inputStyle = {
  padding: '9px 12px',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  fontSize: '14px',
  color: '#2d3748',
  outline: 'none',
  width: '100%',
}
