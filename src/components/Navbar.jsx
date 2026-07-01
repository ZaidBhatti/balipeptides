import { waLink } from '../data.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="wrap navbar-inner">
        <a href="#top" className="logo">
          <span className="logo-mark" />
          BALI PEPTIDES
        </a>
        <div className="navlinks">
          <a href="#catalog">Catalog</a>
          <a href="#process">Verification</a>
          <a href="#reviews">Reviews</a>
          <a href="#disclaimer">Disclaimer</a>
        </div>
        <a
          className="btn btn-whatsapp btn-sm nav-cta"
          href={waLink("Hi, I'd like to ask about your peptides")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Message on WhatsApp
        </a>
      </nav>
    </header>
  )
}
