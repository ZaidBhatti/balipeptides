import { waLink } from '../data.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">Denpasar, Bali · Cold-chain import</div>
          <h1 className="hero-title">
            Verified peptides,<br />
            imported and <em>tested</em>.
          </h1>
          <p className="hero-sub">
            Bali's cold-chain source for research-grade peptides — customs-cleared, third-party
            tested batch by batch, and delivered island-wide the same day. Every vial ships with
            its certificate of analysis.
          </p>
          <div className="hero-actions">
            <a className="btn btn-whatsapp" href={waLink("Hi, I'd like to order peptides")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
            <a className="btn btn-ghost" href="#catalog">Browse the catalog</a>
          </div>
          <div className="hero-microtrust">
            <span>5.0 ★ — 60+ verified reviews</span>
            <span className="dot" />
            <span>Same-day delivery, island-wide</span>
          </div>
        </div>

        <div className="hero-stamp-col" aria-hidden="true">
          <div className="stamp-wrap">
            <svg viewBox="0 0 220 220">
              <defs>
                <path id="circlePath" d="M110,110 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
              </defs>
              <circle cx="110" cy="110" r="108" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2 6" opacity="0.55" />
              <text fontFamily="IBM Plex Mono" fontSize="10.5" fill="var(--gold)" letterSpacing="3.2">
                <textPath href="#circlePath" startOffset="0%">
                  BATCH VERIFIED · COLD CHAIN · CUSTOMS CLEARED · HPLC TESTED ·
                </textPath>
              </text>
            </svg>
            <div className="stamp-core">
              RESEARCH<br />USE<br />ONLY
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
