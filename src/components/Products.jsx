import { products } from '../data.js'

export default function Products() {
  return (
    <section className="products" id="products">
      <div className="how-head reveal">
        <p className="kicker">العلب</p>
        <h2>اختر علبتك</h2>
        <p className="lead">كل علبة ٥٠٠ غرام، ببطاقة حصاد وختم المرحلة. الدفع عند الاستلام أو بالبطاقة.</p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article
            className={product.featured ? 'product featured reveal' : 'product reveal'}
            key={product.name}
          >
            <img src={product.image} alt={product.imageAlt} decoding="async"
              loading={typeof window !== 'undefined' && (window.matchMedia('(max-width: 1024px)').matches || (window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(max-width: 1366px)').matches)) ? 'lazy' : undefined} />
            <div>
              <p className="p-num">{product.tag}</p>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p className="price">{product.price}</p>
              <a href="#order">{product.orderLabel}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
