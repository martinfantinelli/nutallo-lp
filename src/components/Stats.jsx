import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

function useCountUp(target) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(() => (isNaN(Number(target)) ? target : '0'))

  useEffect(() => {
    const n = Number(target)
    if (isNaN(n)) return
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const dur = 1700
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(String(Math.round(eased * n)))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })

    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return [ref, display]
}

const STATS = [
  { num: '10', sup: '+', title: 'Anos no mercado', desc: 'Uma década construindo reputação e resultado no cenário gaúcho.' },
  { num: '500', sup: '+', title: 'Projetos realizados', desc: 'De carros de rua a máquinas de arrancada e autódromo.' },
  { num: 'FT', sup: '', title: 'Credenciada FuelTech', desc: 'Parceira dos líderes em injeção programável para competição.', accent: true },
]

function Stat({ num, sup, title, desc, accent }) {
  const [ref, count] = useCountUp(num)
  return (
    <div className="stat">
      <div ref={ref} className="stat-num">
        {accent ? <span>{num}</span> : <>{count}<span>{sup}</span></>}
      </div>
      <div className="stat-title">{title}</div>
      <div className="stat-desc">{desc}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <Reveal as="div" id="stats">
      {STATS.map((s) => (
        <Stat key={s.title} {...s} />
      ))}
    </Reveal>
  )
}
