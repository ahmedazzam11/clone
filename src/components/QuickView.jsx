import { useEffect, useRef, useState } from 'react'
import Garment from './Garment.jsx'
import AddButton from './AddButton.jsx'
import { useTilt } from '../useTilt.js'

export default function QuickView({ product, qtyOf, onClose, onAdd, onQty }) {
  const artRef = useRef(null)
  const tiltRef = useTilt(9)
  const defaultSize = product.sizes.includes('M')
    ? 'M'
    : product.sizes[Math.floor(product.sizes.length / 2)]
  const [size, setSize] = useState(defaultSize)
  const qty = qtyOf(product.id, size)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const sale = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="modal-art" ref={artRef}>
          <div
            className="modal-art-card"
            ref={tiltRef}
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
          </div>
          <div className="modal-swatches">
            <span className="mini-swatch" style={{ '--c': product.color.hex }} />
            <em>{product.color.name}</em>
            <span className="ver-chip">Version {product.version} of 9</span>
          </div>
        </div>

        <div className="modal-info">
          <p className="eyebrow">{product.categoryName}</p>
          <h2>{product.name}</h2>

          <div className="modal-rating">
            <span>★ {product.rating.toFixed(1)}</span>
            <i>{product.reviews} reviews</i>
            <i className="dot" />
            <i>{product.stock} in stock</i>
          </div>

          <div className="modal-price">
            <b>${product.price}</b>
            {product.compareAt && (
              <>
                <s>${product.compareAt}</s>
                <span className="save">Save ${product.compareAt - product.price}</span>
              </>
            )}
          </div>

          <p className="modal-blurb">{product.blurb}</p>

          <dl className="specs">
            {product.specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="field">
            <label>
              Size <span>{size}</span>
            </label>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-buy">
            <AddButton
              product={product}
              size={size}
              qty={qty}
              onAdd={onAdd}
              onQty={onQty}
              artRef={artRef}
              className="modal-add"
              label={`Add to bag · $${product.price}`}
            />
          </div>

          <p className="modal-note">
            {product.price >= 50
              ? '✓ This piece ships free'
              : `Add $${50 - product.price} more for free delivery`}{' '}
            · 30-day returns
          </p>
        </div>
      </div>
    </div>
  )
}
