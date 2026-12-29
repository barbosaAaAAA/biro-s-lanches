import { useState } from 'react'
import { Plus } from 'lucide-react'
import { categories } from '../data'
import { drinks, items, type Item } from '../menu'
import { money } from '../money'

export function MenuList({ qty, onAdd }: { qty: Record<string, number>; onAdd: (i: Item) => void }) {
  const [active, setActive] = useState(categories[0])
  return (
    <section className="section wrap" id="cardapio">
      <h2>Cardápio</h2>
      <p className="lead">Escolha uma categoria e monte seu pedido.</p>
      <div className="chips">
        {categories.map(c => <button key={c} aria-pressed={c === active} onClick={() => setActive(c)}>{c}</button>)}
      </div>
      {active === 'Bebidas' ? (
        <>
          <ul className="grid">{drinks.map(d => <li className="card" key={d}><h3>{d}</h3></li>)}</ul>
          <p className="lead">Consulte opções e valores das bebidas.</p>
        </>
      ) : (
        <ul className="grid">
          {items.filter(i => i.category === active).map(i => (
            <li className="card" key={i.id}>
              <div className="card__body">
                <h3>{i.name}</h3>
                {i.description && <p>{i.description}</p>}
                <strong>{money(i.price)}</strong>
              </div>
              <button className="add" onClick={() => onAdd(i)} aria-label={`Adicionar ${i.name}`}>
                {qty[i.id] ? <b>{qty[i.id]}</b> : <Plus size={16} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
