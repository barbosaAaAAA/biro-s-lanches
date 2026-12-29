import { useEffect, useState, type FormEvent } from 'react'
import logo from '../assets/logo.webp'
import { business } from '../data'
import { money } from '../money'
import { label, orderText, parseMoney, payments, type Form, type Lines } from '../order'

interface Props { lines: Lines; total: number; form: Form; setForm: (f: Form) => void; onBack: () => void; onNewOrder: () => void }
type Step = 'dados' | 'pagamento' | 'resumo'

export function Checkout({ lines, total, form, setForm, onBack, onNewOrder }: Props) {
  const [step, setStep] = useState<Step>('dados')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<boolean | null>(null)
  const [now] = useState(() => new Date())
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [step])

  const set = (k: keyof Form) => (e: { target: { value: string } }) => { setForm({ ...form, [k]: e.target.value }); setError('') }
  const go = (s: Step) => { setError(''); setCopied(null); setStep(s) }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (step === 'dados') {
      if (!form.name.trim()) return setError('Informe seu nome.')
      if (form.phone.replace(/\D/g, '').length < 10) return setError('Informe o telefone com DDD.')
      if (form.mode === 'Entrega' && (!form.address.trim() || !form.district.trim())) return setError('Informe o endereço e o bairro.')
      return go('pagamento')
    }
    if (!form.payment) return setError('Escolha a forma de pagamento.')
    if (form.payment === 'Dinheiro' && form.change && !(parseMoney(form.change) >= total)) return setError('O troco deve ser para um valor igual ou maior que o subtotal.')
    go('resumo')
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(orderText(form, lines, total)); setCopied(true) } catch { setCopied(false) }
  }

  return (
    <main className="counter">
      <div className="paper">
        <img className="paper__logo" src={logo} alt="" />
        <h1>Biro’s Lanches</h1>
        <p className="center">{business.slogan}</p>
        {lines.length === 0 ? (
          <>
            <p className="center rule">Seu pedido está vazio.</p>
            <button className="stamp" onClick={onBack}>Voltar ao cardápio</button>
          </>
        ) : (
          <>
            <p className="meta">
              Data: {now.toLocaleDateString('pt-BR')}<br />
              Dia: {now.toLocaleDateString('pt-BR', { weekday: 'long' })}<br />
              Etapa: {{ dados: '1 de 3, seus dados', pagamento: '2 de 3, pagamento', resumo: '3 de 3, conferência' }[step]}
            </p>
            <ul className="rule">
              {lines.map(l => <li className="row" key={l.item.id}><span>{label(l)}</span><span>{money(l.qty * l.item.price)}</span></li>)}
            </ul>
            <div className="rule">
              <p className="row row--total"><span>Subtotal</span><span>{money(total)}</span></p>
              {form.mode === 'Entrega' && <p className="row"><span>Taxa de entrega</span><span>a confirmar</span></p>}
            </div>

            {step !== 'resumo' ? (
              <form onSubmit={submit} noValidate>
                {step === 'dados' ? (
                  <div className="rule fields">
                    <fieldset className="options">
                      <legend>Como quer receber?</legend>
                      {(['Entrega', 'Retirada'] as const).map(m => (
                        <label key={m}><input type="radio" name="mode" value={m} checked={form.mode === m} onChange={set('mode')} /><span>{m}</span></label>
                      ))}
                    </fieldset>
                    <label>Nome<input id="name" autoComplete="name" value={form.name} onChange={set('name')} /></label>
                    <label>Telefone<input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} /></label>
                    {form.mode === 'Entrega' && (
                      <>
                        <label>Endereço e número<input id="address" autoComplete="street-address" value={form.address} onChange={set('address')} /></label>
                        <label>Bairro<input id="district" value={form.district} onChange={set('district')} /></label>
                      </>
                    )}
                    <label>Observações<textarea id="notes" rows={2} value={form.notes} onChange={set('notes')} placeholder="Ex.: carne do beirute, em qual lanche vai o adicional" /></label>
                  </div>
                ) : (
                  <div className="rule fields">
                    <fieldset className="options options--list">
                      <legend>Pagamento na {form.mode.toLowerCase()}</legend>
                      {payments.map(p => (
                        <label key={p}><input type="radio" name="payment" value={p} checked={form.payment === p} onChange={set('payment')} /><span>{p}</span></label>
                      ))}
                    </fieldset>
                    {form.payment === 'Dinheiro' && <label>Troco para quanto? (opcional)<input id="change" inputMode="decimal" value={form.change} onChange={set('change')} /></label>}
                  </div>
                )}
                <p className="error" role="alert">{error}</p>
                <button className="stamp" type="submit">{step === 'dados' ? 'Ir para o pagamento' : 'Conferir pedido'}</button>
                <button className="link" type="button" onClick={step === 'dados' ? onBack : () => go('dados')}>Voltar</button>
              </form>
            ) : (
              <>
                <div className="rule">
                  <p className="row"><span>Cliente</span><span>{form.name}</span></p>
                  <p className="row"><span>Telefone</span><span>{form.phone}</span></p>
                  <p className="row"><span>{form.mode}</span><span>{form.mode === 'Entrega' ? `${form.address}, ${form.district}` : 'no balcão'}</span></p>
                  <p className="row"><span>Pagamento</span><span>{form.payment}</span></p>
                  {form.payment === 'Dinheiro' && form.change && <p className="row"><span>Troco para</span><span>R$ {form.change}</span></p>}
                  {form.notes && <p className="row"><span>Obs.</span><span>{form.notes}</span></p>}
                </div>
                <p className="notice"><strong>Pedido ainda não enviado.</strong> Ligue para o Biro’s e confirme. Este resumo não é comprovante de pagamento.</p>
                <a className="stamp" href={business.tel}>Ligar {business.phone}</a>
                <button className="stamp stamp--line" onClick={copy}>{copied ? 'Resumo copiado' : 'Copiar resumo'}</button>
                {copied === false && <pre className="summary">{orderText(form, lines, total)}</pre>}
                <button className="link" onClick={() => go('pagamento')}>Editar pedido</button>
                <button className="link" onClick={onNewOrder}>Já confirmei, limpar carrinho</button>
              </>
            )}
          </>
        )}
        <p className="center thanks">Obrigado!</p>
        <div className="barcode" aria-hidden="true" />
      </div>
    </main>
  )
}
