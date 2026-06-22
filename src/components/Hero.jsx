import { useRef, lazy, Suspense } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import WppIcon from './WppIcon'

// three.js is heavy — keep it out of the critical bundle, load after paint
const HeroBackground = lazy(() => import('./HeroBackground'))

const WPP = 'https://wa.me/5551985244020?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento.'
const EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  const item = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.9, delay, ease: EASE },
        }

  return (
    <section id="hero" ref={ref}>
      <motion.div
        className="hero-photo"
        style={reduce ? undefined : { y: photoY, scale: photoScale }}
      />
      <Suspense fallback={null}>
        <HeroBackground />
      </Suspense>
      <div className="hero-scrim" />

      <div className="hero-inner">
        <motion.p className="hero-kicker kicker" {...item(0.05)}>
          <span className="bar" />
          Porto Alegre <span className="dot">·</span> RS <span className="dot">—</span> desde 2014
        </motion.p>

        <motion.h1 className="hero-title" {...item(0.18)}>
          Engenharia<br />de <span className="red">potência</span>
        </motion.h1>

        <motion.p className="hero-sub" {...item(0.34)}>
          Preparação automotiva de competição: reprogramação, turbo, motor e suspensão —
          com resultado medido no dinamômetro, não prometido.
        </motion.p>

        <motion.div className="hero-actions" {...item(0.48)}>
          <a href={WPP} target="_blank" rel="noreferrer" className="btn btn-red">
            <WppIcon size={17} />
            Solicitar orçamento
          </a>
          <a href="#services" className="hero-scrollcue">
            <span className="arr">↓</span> Nossos serviços
          </a>
        </motion.div>
      </div>
    </section>
  )
}
