import { waLink } from '../data.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function CtaBand() {
  return (
    <section className="cta-band reveal">
      <div className="wrap cta-inner">
        <h2>Request the current batch sheet</h2>
        <p>Get purity data, COAs, and pricing for all five compounds sent directly to you.</p>
        <a className="btn btn-whatsapp" href={waLink('Hi, please send me the current batch sheet')} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Get batch data on WhatsApp
        </a>
      </div>
    </section>
  )
}
