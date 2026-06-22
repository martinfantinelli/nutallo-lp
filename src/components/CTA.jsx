import Reveal from './Reveal'
import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento.'

export default function CTA() {
  return (
    <section id="cta">
      <div className="cta-bg" />
      <div className="cta-bg-scrim" />
      <div className="cta-inner">
        <Reveal>
          <h2 className="display">
            Seu carro<br />merece <span className="red">mais.</span>
          </h2>
          <p className="cta-line">
            Conta o projeto pra gente. Respondemos rápido no WhatsApp e montamos um plano
            de preparação sob medida — com etapas, prazo e laudo.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="cta-right">
          <a href={WPP} target="_blank" rel="noreferrer" className="btn btn-wpp">
            <WppIcon size={20} />
            Falar no WhatsApp
          </a>
          <span className="cta-phone mono">(51) 98524-4020</span>
          <span className="cta-note">Seg — Sex · 08h às 18h</span>
        </Reveal>
      </div>
    </section>
  )
}
