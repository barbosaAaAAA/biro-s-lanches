import { ticker } from '../data'

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0l1.8 7.700 6.700-4.200-4.200 6.700L24 12l-7.700 1.800 4.200 6.700-6.700-4.200L12 24l-1.800-7.700-6.700 4.200 4.200-6.700L0 12l7.700-1.800-4.200-6.700 6.700 4.200z" />
  </svg>
)

export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__track">
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {[...ticker, ...ticker].map((t, i) => <li key={i}>{t}<Star /></li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
