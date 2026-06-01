import { useEffect, useRef, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

function useCountUp(target) {
  const numRef = useRef(null)
  const [display, setDisplay] = useState(() => (isNaN(Number(target)) ? target : '0'))

  useEffect(() => {
    const n = Number(target)
    if (isNaN(n)) return
    const el = numRef.current
    if (!el) return

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const dur = 1800
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(String(Math.round(eased * n)))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })

    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return [numRef, display]
}

const stats = [
  {
    num: '10',
    sup: '+',
    title: 'Anos no Mercado',
    desc: 'Uma década construindo reputação e resultados no mercado gaúcho.',
  },
  {
    num: '500',
    sup: '+',
    title: 'Projetos Realizados',
    desc: 'De carros de rua a máquinas de competição de arrancada e autódromo.',
  },
  {
    num: 'FT',
    sup: '',
    title: 'Credenciada FuelTech',
    desc: 'Oficina parceira dos líderes mundiais em injeções programáveis para competição.',
    accent: true,
  },
]

function StatBlock({ num, sup, title, desc, accent, delay }) {
  const blockRef = useScrollReveal(delay)
  const [numRef, count] = useCountUp(num)

  return (
    <div ref={blockRef} className="stat-block fade">
      <div ref={numRef} className="stat-block-num">
        {accent ? <span>{num}</span> : <>{count}<span>{sup}</span></>}
      </div>
      <div className="stat-block-title">{title}</div>
      <div className="stat-block-desc">{desc}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <div id="stats">
      {stats.map((s, i) => (
        <StatBlock key={s.title} {...s} delay={i * 0.1} />
      ))}
    </div>
  )
}
