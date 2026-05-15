import useScrollReveal from '../hooks/useScrollReveal'

const WPP = 'https://wa.me/5551985244020'

function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function FbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export default function Contact() {
  const ref = useScrollReveal()

  return (
    <section id="contact">
      <div ref={ref} className="contact-info fade">
        <h2 className="contact-heading">ONDE<br /><span>ESTAMOS</span></h2>

        <div className="contact-items">
          <div>
            <p className="c-item-label">Endereço</p>
            <p className="c-item-val">
              Av. Nonoai, 1212 — Loja 02<br />
              Nonoai · Porto Alegre · RS<br />
              CEP 91.720-000
            </p>
          </div>
          <div>
            <p className="c-item-label">Telefone / WhatsApp</p>
            <p className="c-item-val">
              <a href={WPP} target="_blank" rel="noreferrer">(51) 98524-4020</a>
            </p>
          </div>
          <div>
            <p className="c-item-label">Horário</p>
            <p className="c-item-val">Segunda a Sexta<br />08:00 às 18:00</p>
          </div>
        </div>

        <div className="contact-social">
          <a href="https://www.instagram.com/nutallomotorsport/" target="_blank" rel="noreferrer" className="social-btn">
            <IgIcon /> Instagram
          </a>
          <a href="https://www.facebook.com/nutallosuspencoes/" target="_blank" rel="noreferrer" className="social-btn">
            <FbIcon /> Facebook
          </a>
        </div>
      </div>

      <div className="contact-map">
        <iframe
          src="https://maps.google.com/maps?q=Av.+Nonoai+1212+Porto+Alegre+RS&output=embed&z=16"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Nutallo Motorsport no mapa"
        />
      </div>
    </section>
  )
}
