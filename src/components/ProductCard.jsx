import { useRef } from 'react'
import Garment from './Garment.jsx'
import AddButton from './AddButton.jsx'
import { useTilt } from '../useTilt.js'

export default function ProductCard({ product, index, qtyOf, onOpen, onAdd, onQty }) {
  const tiltRef = useTilt(7)
  const visualRef = useRef(null)

  const defaultSize = product.sizes.includes('M')
    ? 'M'
    : product.sizes[Math.floor(product.sizes.length / 2)]
  const qty = qtyOf(product.id, defaultSize)

  const open = () => onOpen(product)

  const sale = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0

  return (
    <article
      className="card"
      ref={tiltRef}
      style={{ '--i': index }}
      onClick={open}
      tabIndex={0}
      role="button"
      aria-label={`${product.name}, $${product.price}. Open details`}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
    >
      <div
        className="card-visual"
        ref={visualRef}
        style={{
          background: `radial-gradient(120% 90% at 50% 30%, ${product.color.hex}45, transparent 66%), var(--tile)`,
        }}
      >
        <Garment shape={product.shape} hex={product.color.hex} />
        <div className="card-glare" />
        <div className="card-badges">
          {product.isNew && <span className="badge new">New</span>}
          {sale > 0 && <span className="badge sale">−{sale}%</span>}
        </div>
        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <span className="action-quick">Quick view</span>
          <AddButton
            product={product}
            size={defaultSize}
            qty={qty}
            onAdd={onAdd}
            onQty={onQty}
            artRef={visualRef}
            className="card-add"
            label="+ Add"
          />
        </div>
      </div>

      <div className="card-info">
        <h3>{product.name}</h3>
        <p className="card-cat">
          {product.color.name} · V{product.version} · {product.fit} fit
        </p>
        <div className="card-row">
          <span className="price">
            ${product.price}
            {product.compareAt && <s>${product.compareAt}</s>}
          </span>
          <span className="card-rating">
            <span>★</span> {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  )
}
