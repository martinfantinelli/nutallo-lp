import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import Reveal from './Reveal'

const FEATS = [
  { n: '01', strong: 'Credenciada FuelTech', rest: 'parceira oficial da maior referência em injeção eletrônica do Brasil.' },
  { n: '02', strong: 'Laudo técnico garantido', rest: 'medições reais no dinamômetro, com curvas, em cada projeto entregue.' },
  { n: '03', strong: 'Resultado em pista', rest: 'carros preparados com títulos em competições gaúchas de arrancada e autódromo.' },
]

export default function About() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="about" ref={ref}>
      <div className="about-media">
        <motion.img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80&auto=format&fit=crop"
          alt="Motor preparado na bancada da Nutallo Motorsport, em Porto Alegre"
          loading="lazy"
          style={reduce ? undefined : { y: imgY }}
        />
        <span className="about-media-cap mono">Oficina <span>·</span> Porto Alegre, RS</span>
      </div>

      <Reveal className="about-body">
        <p className="about-year mono">Desde 2014</p>
        <h2 className="display">Uma década preparando máquinas</h2>
        <p className="about-lead">
          Fundada por Felipe do Canto Alves, a Nutallo nasceu da paixão por automobilismo e
          evoluiu de uma especialidade em suspensões para um centro completo de preparação
          automotiva. Hoje atende de entusiastas a pilotos de competição que exigem o máximo
          em performance e confiabilidade.
        </p>
        <div className="about-feats">
          {FEATS.map((f) => (
            <div className="about-feat" key={f.n}>
              <span className="n mono">{f.n}</span>
              <span><strong>{f.strong}</strong> — {f.rest}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
