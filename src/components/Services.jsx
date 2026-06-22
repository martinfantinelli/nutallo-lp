import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { services } from '../data/services'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services">
      <Reveal className="svc-head">
        <h2 className="display">
          Serviços de<br /><span className="red">performance</span>
        </h2>
        <p>
          Da reprogramação à preparação completa de motor — cada projeto com diagnóstico
          técnico no dinamômetro antes e depois.
        </p>
      </Reveal>

      <div className="svc-stage">
        <div className="svc-list" onMouseLeave={() => setActive(0)}>
          {services.map((svc, i) => (
            <Reveal key={svc.id} y={18} delay={(i % 3) * 0.06} amount={0.3}>
              <Link
                to={`/servicos/${svc.slug}`}
                className={`svc-row ${active === i ? 'active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="svc-idx mono">{svc.id}</span>
                <span className="svc-name">
                  {svc.name}
                  <span className="svc-tag">{svc.tagline}</span>
                </span>
                <span className="svc-arr"><ArrowIcon /></span>
              </Link>
              <img
                className="svc-thumb"
                src={svc.image}
                alt={svc.name.toLowerCase()}
                loading="lazy"
              />
            </Reveal>
          ))}
        </div>

        <div className="svc-media" aria-hidden="true">
          {services.map((svc, i) => (
            <img
              key={svc.id}
              className={`svc-media-img ${active === i ? 'show' : ''}`}
              src={svc.image}
              alt=""
              loading="lazy"
            />
          ))}
          <span className="svc-media-cap mono">
            <span>{services[active].id}</span> — {services[active].name}
          </span>
        </div>
      </div>
    </section>
  )
}
