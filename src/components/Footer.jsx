export default function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <img src="/nutallopf.jpg" alt="" className="footer-brand-img" />
        <span className="footer-brand-text">NUTALLO <em>MOTORSPORT</em></span>
      </div>

      <ul className="footer-links">
        <li><a href="#services">Serviços</a></li>
        <li><a href="#about">Sobre</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>

      <span className="footer-copy">© {new Date().getFullYear()} Nutallo Motorsport</span>
    </footer>
  )
}
