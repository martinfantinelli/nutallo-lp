import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { services } from '../data/services'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

function ServiceRow({ id, name, desc, slug, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <Link ref={ref} to={`/servicos/${slug}`} className="svc-row fade">
      <span className="svc-num">{id}</span>
      <span className="svc-name">{name}</span>
      <span className="svc-desc">{desc}</span>
      <span className="svc-arrow"><ArrowIcon /></span>
    </Link>
  )
}

export default function Services() {
  const headerRef = useScrollReveal()

  return (
    <section id="services">
      <div ref={headerRef} className="services-header fade">
        <h2 className="services-heading">
          SERVIÇOS DE<br /><span>PERFORMANCE</span>
        </h2>
        <p className="services-subtext">
          Da reprogramação à preparação completa — cada projeto com diagnóstico técnico antes e depois.
        </p>
      </div>

      <div className="services-list">
        {services.map((svc, i) => (
          <ServiceRow
            key={svc.id}
            id={svc.id}
            name={svc.name}
            desc={svc.desc}
            slug={svc.slug}
            delay={(i % 3) * 0.1}
          />
        ))}
      </div>
    </section>
  )
}
