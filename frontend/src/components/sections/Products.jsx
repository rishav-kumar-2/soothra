import { products } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function Products() {
  return (
    <section id="products" className="section section-dark">
      <div className="container">
        <p className="section-tag tag-light">The Healing Collection</p>
        <h2 className="section-heading heading-light">
          Precision Formulations.
          <br />
          <em>Doctor-Guided.</em>
        </h2>
        <div className="products-grid">
          {products.map((product, index) => (
            <AnimateOnScroll
              key={product.name}
              className={`product-card ${product.variant}`}
              delay={index * 100}
            >
              <div className="product-badge">{product.badge}</div>
              <div className="product-visual">{product.icon}</div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span className="product-use">{product.use}</span>
            </AnimateOnScroll>
          ))}
        </div>
        <p className="products-note">
          All products are prescription-only and dispensed under medical supervision.
        </p>
      </div>
    </section>
  )
}
