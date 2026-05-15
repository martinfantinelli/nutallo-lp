import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020'

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-img" />
      <div className="hero-fade" />

      <div className="hero-body">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-line" />
          Porto Alegre · RS · Desde 2014
        </p>
        <h1 className="hero-title">
          ALTA<br />
          <span className="t-red">PERFOR</span><span className="t-outline">MANCE</span>
        </h1>
        <p className="hero-sub">
          Especialistas em preparação automotiva.<br />
          Reprogramação de ECU e TCU, turbo, suspensão e muito mais.
        </p>
        <div className="hero-cta-row">
          <a href={WPP} target="_blank" rel="noreferrer" className="hero-btn">
            <WppIcon size={16} />
            Solicitar orçamento
          </a>
          <span className="hero-scroll-hint">↓ Nossos serviços</span>
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <div className="hero-stat-val">10<span>+</span></div>
          <div className="hero-stat-label">Anos de experiência</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-val">500<span>+</span></div>
          <div className="hero-stat-label">Projetos realizados</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-val"><span>FT</span></div>
          <div className="hero-stat-label">Credenciada FuelTech</div>
        </div>
      </div>
    </section>
  )
}
