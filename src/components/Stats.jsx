import useScrollReveal from '../hooks/useScrollReveal'

const stats = [
  {
    num: '10',
    sup: '+',
    title: 'Anos no Mercado',
    desc: 'Uma década construindo reputação e resultados no mercado gaúcho.',
  },
  {
    num: '500',
    sup: '+',
    title: 'Projetos Realizados',
    desc: 'De carros de rua a máquinas de competição de arrancada e autódromo.',
  },
  {
    num: 'FT',
    sup: '',
    title: 'Credenciada FuelTech',
    desc: 'Oficina parceira dos líderes mundiais em centralinas para competição.',
    accent: true,
  },
]

export default function Stats() {
  const refs = [useScrollReveal(0), useScrollReveal(0.1), useScrollReveal(0.2)]

  return (
    <div id="stats">
      {stats.map((s, i) => (
        <div key={s.title} ref={refs[i]} className="stat-block fade">
          <div className="stat-block-num">
            {s.accent ? <span>{s.num}</span> : <>{s.num}<span>{s.sup}</span></>}
          </div>
          <div className="stat-block-title">{s.title}</div>
          <div className="stat-block-desc">{s.desc}</div>
        </div>
      ))}
    </div>
  )
}
