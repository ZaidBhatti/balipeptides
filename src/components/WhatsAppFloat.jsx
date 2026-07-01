import { waLink } from '../data.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink("Hi, I'd like to ask about your peptides")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on WhatsApp"
    >
      <span className="wa-pulse" aria-hidden="true" />
      <WhatsAppIcon className="icon-wa-lg" />
      <span className="wa-float-label">Order on WhatsApp</span>
    </a>
  )
}
