import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/*
 * Visible by DEFAULT. The entrance is played with the Web Animations API from a
 * hidden state back to the element's natural (visible) base style. If the
 * observer never fires — hidden tab, headless renderer, JS failure — the content
 * is already visible, so nothing ever ships blank.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  y = 26,
  delay = 0,
  duration = 750,
  amount = 0.18,
  className,
  ...rest
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return

    let done = false
    const play = () => {
      if (done) return
      done = true
      el.animate(
        [
          { opacity: 0, transform: `translateY(${y}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration, delay: delay * 1000, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'backwards' }
      )
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play()
          io.disconnect()
        }
      },
      { threshold: amount, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)

    return () => io.disconnect()
  }, [reduce, y, delay, duration, amount])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
