import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import Reveal from './Reveal'

/* Drawn on view, visible by default if the observer never fires. */
function DrawPath({ d, className, delay = 0 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    const len = el.getTotalLength()
    el.style.strokeDasharray = String(len)
    el.style.strokeDashoffset = String(len)

    let done = false
    const reveal = () => {
      if (done) return
      done = true
      const a = el.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: 1500, delay: delay * 1000, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' }
      )
      a.onfinish = () => { el.style.strokeDashoffset = '0' }
    }

    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { reveal(); io.disconnect() } },
      { threshold: 0.3 }
    )
    io.observe(el)
    const fallback = setTimeout(() => { if (!done) { el.style.strokeDashoffset = '0' } }, 1800)

    return () => { io.disconnect(); clearTimeout(fallback) }
  }, [reduce, delay])

  return <path ref={ref} className={className} d={d} />
}

function Dyno() {
  // power: rising curve; torque: early-peak arc. Coordinates in a 400x240 box.
  const power = 'M 30 205 C 110 200, 150 150, 220 95 S 320 38, 372 28'
  const torque = 'M 30 175 C 90 150, 130 95, 200 90 S 300 120, 372 150'

  return (
    <div className="dyno">
      <svg viewBox="0 0 400 240" preserveAspectRatio="none" role="img" aria-label="Curva de potência e torque no dinamômetro">
        <g className="dyno-grid">
          {[40, 80, 120, 160, 200].map((y) => (
            <line key={y} x1="30" y1={y} x2="372" y2={y} />
          ))}
          {[100, 170, 240, 310].map((x) => (
            <line key={x} x1={x} y1="20" x2={x} y2="210" />
          ))}
          <line x1="30" y1="210" x2="372" y2="210" stroke="rgba(255,255,255,0.14)" />
          <line x1="30" y1="20" x2="30" y2="210" stroke="rgba(255,255,255,0.14)" />
        </g>
        <DrawPath className="dyno-curve torque" d={torque} delay={0.1} />
        <DrawPath className="dyno-curve pot" d={power} delay={0.25} />
        <text className="dyno-axis-label" x="30" y="228">2.000</text>
        <text className="dyno-axis-label" x="330" y="228">7.500 RPM</text>
      </svg>
      <div className="dyno-legend">
        <span className="pot mono">Potência</span>
        <span className="torque mono">Torque</span>
      </div>
    </div>
  )
}

export default function Proof() {
  return (
    <section id="proof">
      <div className="proof-inner">
        <Reveal className="proof-copy">
          <p className="kicker" style={{ marginBottom: '1rem' }}>
            <span className="dot">●</span> Dinamômetro
          </p>
          <h2 className="display">
            A ferramenta<br />da <span className="red">verdade</span>
          </h2>
          <p>
            É no dyno que separamos suposição de fato. Medimos potência e torque nas rodas,
            monitoramos AFR, temperatura e boost ao vivo, e entregamos laudo técnico com curvas
            graficadas — antes e depois de cada preparação.
          </p>
          <div className="proof-meta">
            <div className="proof-meta-item">
              <div className="v mono">+30<span>%</span></div>
              <div className="l">ganho médio de potência</div>
            </div>
            <div className="proof-meta-item">
              <div className="v mono">100<span>%</span></div>
              <div className="l">projetos com laudo</div>
            </div>
            <div className="proof-meta-item">
              <div className="v mono">AFR</div>
              <div className="l">monitorado ao vivo</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Dyno />
        </Reveal>
      </div>
    </section>
  )
}
