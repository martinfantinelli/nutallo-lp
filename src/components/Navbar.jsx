import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import useNavStuck from '../hooks/useNavStuck'
import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020'

export default function Navbar() {
  const stuck = useNavStuck()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const s = (id) => isHome ? `#${id}` : `/#${id}`

  return (
    <>
      <nav id="nav" className={stuck ? 'stuck' : ''}>
        <Link to="/" className="nav-logo">
          <img src="/nutallopf.jpg" alt="Nutallo" className="nav-logo-img" />
          <span className="nav-logo-text">NUTALLO <em>MOTORSPORT</em></span>
        </Link>

        <ul className="nav-links">
          <li><a href={s('services')}>Serviços</a></li>
          <li><a href={s('about')}>Sobre</a></li>
          <li><a href={s('contact')}>Contato</a></li>
        </ul>

        <a href={WPP} target="_blank" rel="noreferrer" className="nav-wpp">
          <WppIcon size={14} />
          (51) 98524-4020
        </a>

        <button className="nav-ham" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-drawer ${open ? 'open' : ''}`}>
        <a href={s('services')} onClick={close}>Serviços</a>
        <a href={s('about')}    onClick={close}>Sobre</a>
        <a href={s('contact')}  onClick={close}>Contato</a>
        <a href={WPP} target="_blank" rel="noreferrer" style={{ color: 'var(--wpp)' }} onClick={close}>
          WhatsApp: (51) 98524-4020
        </a>
      </div>
    </>
  )
}
