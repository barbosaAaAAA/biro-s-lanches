import { money } from './money'
import type { useCart } from './useCart'

export const payments = ['Pix', 'Cartão de débito', 'Cartão de crédito', 'Dinheiro']

export interface Form { name: string; phone: string; mode: 'Entrega' | 'Retirada'; address: string; district: string; payment: string; change: string; notes: string }
export const emptyForm: Form = { name: '', phone: '', mode: 'Entrega', address: '', district: '', payment: '', change: '', notes: '' }

export type Lines = ReturnType<typeof useCart>['lines']
export const label = (l: Lines[number]) => `${l.qty}x ${l.item.category === 'Adicionais' ? 'Adicional: ' : ''}${l.item.name}`
export const parseMoney = (v: string) => Number(v.replace(/[^\d,]/g, '').replace(',', '.'))

export const orderText = (f: Form, lines: Lines, total: number) => [
  "PEDIDO - BIRO'S LANCHES",
  ...lines.map(l => `${label(l)} - ${money(l.qty * l.item.price)}`),
  `Subtotal: ${money(total)}`,
  f.mode === 'Entrega' ? `Entrega: ${f.address}, ${f.district} (taxa a confirmar)` : 'Retirada no balcão',
  `Nome: ${f.name}`,
  `Telefone: ${f.phone}`,
  `Pagamento: ${f.payment}${f.payment === 'Dinheiro' && f.change ? ` (troco para R$ ${f.change})` : ''}`,
  f.notes && `Observações: ${f.notes}`,
].filter(Boolean).join('\n')
