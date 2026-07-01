import { testimonials } from '../data.js'
import { GateMark } from './BaliMotif.jsx'

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-band">
      <GateMark className="gate-mark gate-left" />
      <GateMark className="gate-mark gate-right" />
      <div className="wrap section reveal">
        <div className="sec-head">
          <div>
            <div className="eyebrow on-paper">03 / ON THE ISLAND</div>
            <h2 className="on-paper-h">What researchers in Bali say</h2>
          </div>
          <p className="sec-desc on-paper-desc">5.0★ average across 60+ verified Google reviews.</p>
        </div>

        <div className="reviews-grid">
          {testimonials.map((t) => (
            <figure className="review-card" key={t.name}>
              <div className="stars">★★★★★</div>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
