import useScrollReveal from '../hooks/useScrollReveal'

export default function About() {
  const textRef = useScrollReveal()

  return (
    <section id="about">
      <div className="about-img">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=80&auto=format&fit=crop"
          alt="Nutallo Motorsport — Porto Alegre"
          loading="lazy"
        />
        <span className="about-img-label">Porto Alegre · RS</span>
      </div>

      <div ref={textRef} className="about-text fade">
        <div className="about-year" aria-hidden="true">2014</div>
        <h2 className="about-heading">UMA DÉCADA PREPARANDO MÁQUINAS</h2>
        <p className="about-body">
          Fundada por Felipe do Canto Alves, a Nutallo nasceu da paixão por automobilismo e evoluiu
          de uma especialidade em suspensões para um centro completo de preparação automotiva em
          Porto Alegre. Credenciada FuelTech, a oficina atende desde entusiastas até pilotos de
          competição que exigem o máximo em performance e confiabilidade.
        </p>
        <div className="about-feats">
          <div className="about-feat">
            <strong>Oficina credenciada FuelTech</strong> — parceiros oficiais da maior referência em ECU do Brasil.
          </div>
          <div className="about-feat">
            <strong>Diagnóstico técnico garantido</strong> — laudo com medições reais no dinamômetro em cada projeto.
          </div>
          <div className="about-feat">
            <strong>Resultados em pista</strong> — carros preparados com títulos em competições gaúchas.
          </div>
        </div>
      </div>
    </section>
  )
}
