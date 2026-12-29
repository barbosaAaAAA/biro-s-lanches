import { useEffect, useState } from 'react'
import { items } from './menu'

const KEY = 'biros-pedido'
function load(): Record<string, number> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return v && typeof v === 'object' ? (v as Record<string, number>) : {}
  } catch { return {} }
}

export function useCart() {
  const [qty, setQty] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(qty)) } catch { /* sem armazenamento */ } }, [qty])
  const change = (id: string, delta: number) =>
    setQty(q => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + delta) }))
  const lines = items.filter(i => qty[i.id] > 0).map(item => ({ item, qty: qty[item.id] }))
  return {
    qty, lines, change, clear: () => setQty({}),
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.qty * l.item.price, 0),
  }
}
