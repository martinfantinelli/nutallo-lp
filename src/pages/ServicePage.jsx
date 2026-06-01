import { useParams, Link, Navigate } from 'react-router-dom'
import { services } from '../data/services'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import WppIcon from '../components/WppIcon'
import useScrollReveal from '../hooks/useScrollReveal'
import './ServicePage.css'

const WPP = 'https://wa.me/5551985244020'

function ProcessStep({ num, title, desc, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <div ref={ref} className="sp-step fade">
      <div className="sp-step-num">{num}</div>
      <div className="sp-step-title">{title}</div>
      <div className="sp-step-desc">{desc}</div>
    </div>
  )
}

function BenefitCard({ value, label, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <div ref={ref} className="sp-benefit fade">
      <div className="sp-benefit-value">{value}</div>
      <div className="sp-benefit-label">{label}</div>
    </div>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const service = services.find(s => s.slug === slug)

  if (!service) return <Navigate to="/" replace />

  const idx = services.indexOf(service)
  const progressPct = ((idx + 1) / services.length) * 100
  const others = services.filter(s => s.slug !== slug).slice(0, 3)

  const overviewRef = useScrollReveal()
  const processHeaderRef = useScrollReveal()
  const otherHeaderRef = useScrollReveal()
  const ctaRef = useScrollReveal()

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section className="sp-hero">
        <div
          className="sp-hero-img"
          style={{ backgroundImage: `url('${service.image}')` }}
        />
        <div className="sp-hero-overlay" />
        <div className="sp-hero-num" aria-hidden="true">{service.id}</div>

        <div className="sp-hero-body">
          <Link to="/" className="sp-back">← Todos os serviços</Link>
          <p className="sp-hero-eyebrow">
            <span className="sp-hero-eyebrow-line" />
            Nutallo Motorsport
          </p>
          <h1 className="sp-hero-title">{service.name}</h1>
          <p className="sp-hero-tagline">{service.tagline}</p>
        </div>

        <div className="sp-hero-stat">
          <div className="sp-hero-stat-val">
            {service.stat.num}<em>{service.stat.unit}</em>
          </div>
          <div className="sp-hero-stat-label">{service.stat.label}</div>
        </div>

        <div className="sp-progress">
          <div className="sp-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="sp-overview">
        <div ref={overviewRef} className="sp-overview-inner fade">
          <div>
            <div className="sp-section-label">Visão Geral</div>
            <p className="sp-overview-body">{service.description}</p>
          </div>
          <div>
            <h2 className="sp-overview-heading">
              O QUE ESTÁ<br /><span>INCLUÍDO</span>
            </h2>
            <ul className="sp-checklist">
              {service.details.map((d, i) => (
                <li key={i} className="sp-check-item">
                  <span className="sp-check-mark">—</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <div className="sp-benefits">
        <div className="sp-benefits-inner">
          <div className="sp-benefits-label">Benefícios</div>
        </div>
        <div className="sp-benefits-grid">
          {service.benefits.map((b, i) => (
            <BenefitCard key={i} value={b.value} label={b.label} delay={i * 0.08} />
          ))}
        </div>
      </div>

      {/* ── Process ── */}
      <section className="sp-process">
        <div ref={processHeaderRef} className="sp-process-header fade">
          <div className="sp-section-label">Processo</div>
          <h2 className="sp-process-heading">
            COMO <span>TRABALHAMOS</span>
          </h2>
        </div>
        <div className="sp-steps">
          {service.process.map((step, i) => (
            <ProcessStep
              key={step.title}
              num={String(i + 1).padStart(2, '0')}
              title={step.title}
              desc={step.desc}
              delay={i * 0.1}
            />
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="sp-cta">
        <div ref={ctaRef} className="sp-cta-inner fade">
          <div>
            <p className="sp-cta-label">Solicite seu orçamento</p>
            <h2 className="sp-cta-heading">
              PRONTO PARA<br /><span>EVOLUIR?</span>
            </h2>
          </div>
          <div className="sp-cta-right">
            <a href={WPP} target="_blank" rel="noreferrer" className="sp-wpp-btn">
              <WppIcon size={20} />
              Falar no WhatsApp
            </a>
            <span className="sp-cta-note">Resposta em até 2h</span>
          </div>
        </div>
      </section>

      {/* ── Other Services ── */}
      <section className="sp-other">
        <div ref={otherHeaderRef} className="sp-other-header fade">
          <h2 className="sp-other-title">OUTROS <span>SERVIÇOS</span></h2>
        </div>
        <div className="sp-other-grid">
          {others.map(s => (
            <Link key={s.id} to={`/servicos/${s.slug}`} className="sp-other-card">
              <span className="sp-other-num">{s.id}</span>
              <span className="sp-other-name">{s.name}</span>
              <span className="sp-other-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
