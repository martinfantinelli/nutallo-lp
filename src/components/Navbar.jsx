import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import useNavStuck from '../hooks/useNavStuck'
import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento.'

export default function Navbar() {
  const stuck = useNavStuck()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const s = (id) => (isHome ? `#${id}` : `/#${id}`)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav id="nav" className={stuck ? 'stuck' : ''}>
        <Link to="/" className="nav-logo" onClick={close}>
          <img src="/nutallopf.jpg" alt="Nutallo Motorsport" className="nav-logo-img" />
          <span className="nav-logo-text">Nutallo<em>Motorsport</em></span>
        </Link>

        <ul className="nav-links">
          <li><a href={s('services')}>Serviços</a></li>
          <li><a href={s('proof')}>Dinamômetro</a></li>
          <li><a href={s('about')}>Sobre</a></li>
          <li><a href={s('contact')}>Contato</a></li>
        </ul>

        <a href={WPP} target="_blank" rel="noreferrer" className="nav-cta">
          <WppIcon size={15} />
          (51) 98524-4020
        </a>

        <button
          className={`nav-ham ${open ? 'x' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-drawer ${open ? 'open' : ''}`}>
        <a href={s('services')} onClick={close}>Serviços</a>
        <a href={s('proof')} onClick={close}>Dinamômetro</a>
        <a href={s('about')} onClick={close}>Sobre</a>
        <a href={s('contact')} onClick={close}>Contato</a>
        <a href={WPP} target="_blank" rel="noreferrer" className="drawer-wpp" onClick={close}>
          WhatsApp · (51) 98524-4020
        </a>
      </div>
    </>
  )
}
