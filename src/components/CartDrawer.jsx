import Garment from './Garment.jsx'

export default function CartDrawer({ open, items, subtotal, shipping, total, onClose, onQty, onRemove, onCheckout }) {
  const count = items.reduce((s, i) => s + i.qty, 0)
  const remaining = Math.max(0, 50 - subtotal)
  const progress = Math.min(100, (subtotal / 50) * 100)

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose} />

      <aside
        className={`drawer ${open ? 'open' : ''}`}
        aria-hidden={!open}
        inert={open ? undefined : ''}
        aria-label="Shopping bag"
      >
        <div className="drawer-head">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2>
              Shopping bag {count > 0 && <span>{count}</span>}
            </h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="empty">
            <div className="empty-art">
              <Garment shape="tee" hex="#0f6b5a" />
            </div>
            <h3>Your bag is empty</h3>
            <p>Find something you like in the collection. Every piece is one of a kind.</p>
            <button className="btn btn-accent" onClick={onClose}>
              Browse the collection
            </button>
          </div>
        ) : (
          <>
            <div className="ship">
              <p>
                {remaining > 0 ? (
                  <>
                    Add <b>${remaining}</b> more for free delivery
                  </>
                ) : (
                  <>
                    <b>Free delivery</b> unlocked ✓
                  </>
                )}
              </p>
              <div className="ship-bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart-list">
              {items.map((it) => (
                <li key={`${it.id}-${it.size}`} className="cart-item">
                  <div
                    className="cart-art"
                    style={{
                      background: `radial-gradient(120% 90% at 50% 30%, ${it.product.color.hex}45, transparent 66%), var(--tile)`,
                    }}
                  >
                    <Garment shape={it.product.shape} hex={it.product.color.hex} />
                  </div>
                  <div className="cart-meta">
                    <h4>{it.product.name}</h4>
                    <p className="cart-sub">
                      {it.product.color.name} · Version {it.product.version} · {it.product.fit} fit
                    </p>
                    <p className="cart-size">
                      Size {it.size} · ${it.product.price} each
                    </p>
                    <div className="cart-controls">
                      <div className="mini-stepper">
                        <button
                          onClick={() => onQty(it.id, it.size, it.qty - 1)}
                          aria-label={`Remove one ${it.product.name}`}
                        >
                          −
                        </button>
                        <span>{it.qty}</span>
                        <button
                          onClick={() => onQty(it.id, it.size, it.qty + 1)}
                          aria-label={`Add one ${it.product.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button className="remove" onClick={() => onRemove(it.id, it.size)}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <b className="cart-price">${it.product.price * it.qty}</b>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <div className="sum">
                <span>Subtotal</span>
                <b>${subtotal}</b>
              </div>
              <div className="sum">
                <span>Delivery</span>
                <b>{shipping === 0 ? 'Free' : `$${shipping}`}</b>
              </div>
              <div className="sum total">
                <span>Total</span>
                <b>${total}</b>
              </div>
              <button className="btn btn-accent checkout" onClick={onCheckout}>
                Go to checkout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button className="link-btn" onClick={onClose}>
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
