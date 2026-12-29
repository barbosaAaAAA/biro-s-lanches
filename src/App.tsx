import { useEffect, useState } from 'react'
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react'
import logo from './assets/logo.webp'
import lanches from './assets/lanches.webp'
import biro from './assets/biro.webp'
import { business as b, hours, nav } from './data'
import { Marquee } from './components/Marquee'
import { MenuList } from './components/MenuList'
import { CartDrawer } from './components/CartDrawer'
import { Checkout } from './components/Checkout'
import { emptyForm } from './order'
import { useCart } from './useCart'
import { scrollTo } from './components/scrollTo'

export function App() {
  const [open, setOpen] = useState(false)
  const [bag, setBag] = useState(false)
  const cart = useCart()
  const [checkout, setCheckout] = useState(() => location.hash === '#checkout')
  const [form, setForm] = useState(emptyForm)
  useEffect(() => {
    const sync = () => setCheckout(location.hash === '#checkout')
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])
  const leave = () => {
    location.hash = 'cardapio'
    setCheckout(false)
    requestAnimationFrame(() => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'instant' }))
  }
  const go = (id: string) => { scrollTo(id); setOpen(false) }
  if (checkout) return (
    <Checkout lines={cart.lines} total={cart.total} form={form} setForm={setForm} onBack={leave}
      onNewOrder={() => { cart.clear(); setForm(emptyForm); leave() }} />
  )
  return (
    <>
      <header className="header">
        <div className="wrap header__row">
          <button className="logo" onClick={() => go('inicio')}><img src={logo} alt="" />{b.name}</button>
          <nav className={open ? 'nav nav--open' : 'nav'}>
            {nav.map(([label, id]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
          </nav>
          <div className="header__actions">
            <button className="btn" onClick={() => setBag(true)}>Meu pedido{cart.count > 0 && <b className="count">{cart.count}</b>}</button>
            <button className="burger-toggle" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero wrap" id="inicio">
          <img className="hero__logo" src={logo} alt="Biro’s Lanches, desde 1985. Seu lanche com sabor de tradição" />
          <h1>{b.slogan}</h1>
          <p className="lead">Os melhores lanches e cervejas artesanais de Vargem Grande do Sul.</p>
          <div className="actions">
            <button className="btn" onClick={() => go('cardapio')}>Ver cardápio</button>
            <a className="btn btn--line" href={b.tel}><Phone size={14} />{b.phone}</a>
          </div>
        </section>
        <Marquee />
        <section className="section wrap" id="tradicao">
          <h2>Mais de 40 anos<br />de tradição</h2>
          <p className="lead">Seu lanche com sabor de tradição, desde 1985.</p>
          <div className="photos">
            <div className="photo"><img src={lanches} alt="Lanches do Biro’s embalados" /></div>
            <div className="photo"><img src={biro} alt="Mesa do Biro’s com lanche e cerveja" /></div>
          </div>
          <a className="rating" href={b.reviews} target="_blank" rel="noreferrer">
            <strong>{b.rating}</strong>
            <span><em aria-hidden="true">★★★★★</em>{b.reviewCount} avaliações no Google</span>
          </a>
        </section>
        <MenuList qty={cart.qty} onAdd={item => cart.change(item.id, 1)} />
        <section className="section wrap" id="contato">
          <h2>Disk delivery</h2>
          <p className="phone">{b.phone}</p>
          <div className="actions">
            <a className="btn" href={b.tel}><Phone size={14} />Ligar</a>
            <a className="btn btn--line" href={b.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="btn btn--line" href={b.instagram} target="_blank" rel="noreferrer">@biros.lanches</a>
          </div>
          <div className="info">
            <div className="box">
              <h3><MapPin size={20} />Onde estamos</h3>
              <p>{b.street}<br />{b.city}</p>
              <a href={b.maps} target="_blank" rel="noreferrer">Abrir no mapa</a>
            </div>
            <div className="box">
              <h3><Clock size={20} />Horário</h3>
              <dl>{hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
            </div>
          </div>
        </section>
      </main>
      <footer>{b.name} · Vargem Grande do Sul - SP</footer>
      <CartDrawer open={bag} onClose={() => setBag(false)} cart={cart} onCheckout={() => { setBag(false); location.hash = 'checkout'; setCheckout(true) }} />
    </>
  )
}
