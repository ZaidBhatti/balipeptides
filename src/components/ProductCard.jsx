import VialArt from './VialArt.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { waLink } from '../data.js'

export default function ProductCard({ product }) {
  return (
    <div className={`spec-card ${product.featured ? 'spec-card-featured' : ''}`}>
      {product.featured && <div className="featured-flag">Most ordered stack</div>}
      <div className="spec-top">
        <span className="spec-tag" style={{ color: product.accent, borderColor: product.accent }}>
          {product.tag}
        </span>
        <span className="spec-batch">LOT {product.lot}</span>
      </div>

      <div className="spec-body">
        <div className="spec-art">
          <VialArt accent={product.accent} label={product.vial.split(' ')[0]} />
        </div>
        <div className="spec-info">
          <h3>{product.name}</h3>
          <div className="full-name">{product.fullName}</div>
          <p className="spec-blurb">{product.blurb}</p>

          <div className="spec-meta">
            <div><span>Purity</span><strong>{product.purity}</strong></div>
            <div><span>Form</span><strong>{product.form}</strong></div>
            <div><span>Vial size</span><strong>{product.vial}</strong></div>
            <div><span>Storage</span><strong>-20°C, cold-chain shipped</strong></div>
          </div>
        </div>
      </div>

      <div className="spec-price-row">
        <div className="spec-price">
          {product.price}
          <span>{product.priceUnit}</span>
        </div>
        <a
          className="btn btn-whatsapp btn-sm"
          href={waLink(`Hi, I'd like to order ${product.name} (${product.vial})`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Order
        </a>
      </div>
      <a className="coa-link" href="#" onClick={(e) => e.preventDefault()}>
        Request current-lot COA →
      </a>
    </div>
  )
}
