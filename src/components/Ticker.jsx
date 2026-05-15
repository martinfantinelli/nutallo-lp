const ITEMS = [
  'REPROGRAMAÇÃO DE ECU E TCU',
  'SISTEMAS TURBO',
  'PREPARAÇÃO INTERNA',
  'ESCAPAMENTO ESPORTIVO',
  'SETUP DE SUSPENSÃO',
  'DINAMÔMETRO',
]

const repeated = [...ITEMS, ...ITEMS]

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {repeated.map((item, i) => (
          <span key={i}>
            <span className="ticker-item">{item}</span>
            <span className="ticker-sep">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
