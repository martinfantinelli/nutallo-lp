import Reveal from './Reveal'

export default function Manifesto() {
  return (
    <section id="manifesto">
      <div className="manifesto-grid">
        <Reveal>
          <p className="manifesto-lead">
            Números não <span className="red">mentem.</span> Cada projeto entra e sai do dinamômetro.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="manifesto-side">
          <p className="manifesto-body">
            A Nutallo não promete potência — <strong>ela mede.</strong> Toda preparação começa
            com um baseline real e termina com laudo técnico e curvas graficadas. É assim que
            separamos suposição de fato.
          </p>
          <p className="manifesto-body">
            Credenciados FuelTech, trabalhamos com tolerâncias de competição em motores de rua
            e de pista. <strong>Confiabilidade primeiro, número depois</strong> — porque potência
            que não dura não conta.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
