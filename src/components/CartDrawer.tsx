import { useEffect, useRef } from 'react'
import { Minus, Plus, X } from 'lucide-react'
import { money } from '../money'
import type { useCart } from '../useCart'

interface Props { open: boolean; onClose: () => void; cart: ReturnType<typeof useCart>; onCheckout: () => void }

export function CartDrawer({ open, onClose, cart, onCheckout }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog ref={ref} className="drawer" onClose={onClose} onClick={e => e.target === ref.current && onClose()} aria-label="Seu pedido">
      <div className="drawer__inner">
        <div className="drawer__head">
          <h2>Seu pedido</h2>
          <button onClick={onClose} aria-label="Fechar"><X size={20} /></button>
        </div>
        <div className="drawer__scroll">
          {cart.lines.length === 0 ? <p className="empty">Seu pedido está vazio. Escolha os itens no cardápio.</p> : (
            <>
              <ul className="lines">
                {cart.lines.map(({ item, qty }) => (
                  <li key={item.id}>
                    <div>
                      <h3>{item.category === 'Adicionais' ? `Adicional: ${item.name}` : item.name}</h3>
                      <strong>{money(item.price * qty)}</strong>
                    </div>
                    <div className="qty">
                      <button onClick={() => cart.change(item.id, -1)} aria-label={`Tirar um ${item.name}`}><Minus size={14} /></button>
                      <span>{qty}</span>
                      <button onClick={() => cart.change(item.id, 1)} aria-label={`Mais um ${item.name}`}><Plus size={14} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="drawer__total"><span>Subtotal</span><strong>{money(cart.total)}</strong></div>
        {cart.count > 0 && (
          <div className="drawer__actions">
            <button className="btn" onClick={onCheckout}>Finalizar pedido</button>
          </div>
        )}
      </div>
    </dialog>
  )
}
