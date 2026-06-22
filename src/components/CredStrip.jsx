import { motion, useReducedMotion } from 'motion/react'

const ITEMS = [
  'Credenciada FuelTech',
  'Laudo no dinamômetro',
  'Reprogramação ECU / TCU',
  'Projetos de competição',
  'Inox AISI 304 sob medida',
  'Desde 2014 em Porto Alegre',
]

function Track({ aria }) {
  return (
    <div className="credstrip-track" aria-hidden={aria}>
      {ITEMS.map((t, i) => (
        <span className="cred-item" key={i}>{t}</span>
      ))}
    </div>
  )
}

export default function CredStrip() {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <div className="credstrip">
        <Track />
      </div>
    )
  }

  return (
    <div className="credstrip" role="presentation">
      <motion.div
        style={{ display: 'flex' }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
      >
        <Track />
        <Track aria />
      </motion.div>
    </div>
  )
}
