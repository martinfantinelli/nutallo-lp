export default function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <img src="/nutallopf.jpg" alt="" />
        <span className="footer-brand-text">Nutallo Motorsport</span>
      </div>

      <ul className="footer-links">
        <li><a href="#services">Serviços</a></li>
        <li><a href="#proof">Dinamômetro</a></li>
        <li><a href="#about">Sobre</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>

      <span className="footer-copy">© {new Date().getFullYear()} Nutallo Motorsport · Porto Alegre, RS</span>
    </footer>
  )
}
