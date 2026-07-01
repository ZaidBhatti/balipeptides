import ProductCard from './ProductCard.jsx'
import { products } from '../data.js'

export default function Catalog() {
  return (
    <section id="catalog" className="wrap section">
      <div className="sec-head reveal">
        <div>
          <div className="sec-num">01 / CATALOG</div>
          <h2>Current inventory</h2>
        </div>
        <p className="sec-desc">
          Five compounds, held in stock in Bali. Batch numbers and COAs are issued at the time of order.
        </p>
      </div>

      <div className="catalog-grid">
        {products.map((p, i) => (
          <div className="reveal" key={p.id} style={{ transitionDelay: `${i * 60}ms` }}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  )
}
