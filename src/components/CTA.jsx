import useScrollReveal from '../hooks/useScrollReveal'
import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020'

export default function CTA() {
  const ref = useScrollReveal()

  return (
    <section id="cta">
      <div className="cta-bg" />
      <div ref={ref} className="cta-inner fade">
        <div>
          <p className="cta-label">Pronto para evoluir?</p>
          <h2 className="cta-heading">
            SEU CARRO<br />MERECE<br /><span>MAIS.</span>
          </h2>
          <p className="cta-phone">(51) 98524-4020</p>
        </div>
        <div className="cta-right">
          <a href={WPP} target="_blank" rel="noreferrer" className="cta-wpp-btn">
            <WppIcon size={20} />
            Falar no WhatsApp
          </a>
          <span className="cta-note">Seg — Sex · 08:00 às 18:00</span>
        </div>
      </div>
    </section>
  )
}
