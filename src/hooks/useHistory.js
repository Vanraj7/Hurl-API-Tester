import { useState } from 'react'

const KEY = 'hurl_history'
const MAX = 50

export function useHistory() {
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]') }
    catch { return [] }
  })

  function push(entry) {
    setHistory(prev => {
      const next = [{ ...entry, id: Date.now() }, ...prev].slice(0, MAX)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  function clear() {
    setHistory([])
    localStorage.removeItem(KEY)
  }

  return { history, push, clear }
}
