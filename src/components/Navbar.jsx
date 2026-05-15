import { useState } from 'react'
import useNavStuck from '../hooks/useNavStuck'
import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020'

export default function Navbar() {
  const stuck = useNavStuck()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <nav id="nav" className={stuck ? 'stuck' : ''}>
        <a href="#" className="nav-logo">
          <img src="/nutallopf.jpg" alt="Nutallo" className="nav-logo-img" />
          <span className="nav-logo-text">NUTALLO <em>MOTORSPORT</em></span>
        </a>

        <ul className="nav-links">
          <li><a href="#services">Serviços</a></li>
          <li><a href="#about">Sobre</a></li>
          <li><a href="#contact">Contato</a></li>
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
        <a href="#services" onClick={close}>Serviços</a>
        <a href="#about"    onClick={close}>Sobre</a>
        <a href="#contact"  onClick={close}>Contato</a>
        <a href={WPP} target="_blank" rel="noreferrer" style={{ color: 'var(--wpp)' }} onClick={close}>
          WhatsApp: (51) 98524-4020
        </a>
      </div>
    </>
  )
}
