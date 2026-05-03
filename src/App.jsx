import { useState, useEffect } from 'react'
import Header from './components/Header'
import Summary from './components/Summary'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import './App.css'

const CATEGORIES = {
  income: ['給与', 'ボーナス', '副業', '投資', 'その他収入'],
  expense: ['食費', '住居費', '光熱費', '通信費', '交通費', '医療費', '娯楽費', '衣服費', '日用品', 'その他支出'],
}

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('kakeibo-transactions')
    return saved ? JSON.parse(saved) : []
  })
  const [filterMonth, setFilterMonth] = useState(() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  })

  useEffect(() => {
    localStorage.setItem('kakeibo-transactions', JSON.stringify(transactions))
  }, [transactions])

  const addTransaction = (transaction) => {
    setTransactions((prev) => [{ ...transaction, id: Date.now() }, ...prev])
  }

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  const filtered = transactions.filter((t) => t.date.startsWith(filterMonth))

  const totalIncome = filtered
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = filtered
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="left-panel">
          <TransactionForm categories={CATEGORIES} onAdd={addTransaction} />
        </div>
        <div className="right-panel">
          <Summary
            income={totalIncome}
            expense={totalExpense}
            filterMonth={filterMonth}
            onMonthChange={setFilterMonth}
          />
          <TransactionList transactions={filtered} onDelete={deleteTransaction} />
        </div>
      </main>
    </div>
  )
}

export default App
