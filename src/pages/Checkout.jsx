import Garment from '../components/Garment.jsx'

const COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Egypt', 'United Arab Emirates']

export default function Checkout({ items, subtotal, shipping, total, onBack, onPlace }) {
  const count = items.reduce((s, i) => s + i.qty, 0)

  const submit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    onPlace({
      email: fd.get('email'),
      name: fd.get('name'),
      phone: fd.get('phone'),
      address: fd.get('address'),
      city: fd.get('city'),
      zip: fd.get('zip'),
      country: fd.get('country'),
    })
  }

  return (
    <section className="page checkout-page">
      <div className="page-inner">
        <button className="back-link" onClick={onBack}>
          ← Back to shop
        </button>

        <div className="page-head">
          <p className="eyebrow">Secure checkout · Demo store</p>
          <h1>Checkout</h1>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <h3>Your bag is empty.</h3>
            <p>Add a piece to the bag first, then come back here to finish the order.</p>
            <button className="btn btn-accent" onClick={onBack}>
              Browse the collection
            </button>
          </div>
        ) : (
          <form className="checkout-grid" onSubmit={submit}>
            <div className="co-form">
              <section className="form-card">
                <h2>Contact</h2>
                <label className="input">
                  <span>Email</span>
                  <input type="email" name="email" required placeholder="you@example.com" autoComplete="email" />
                </label>
              </section>

              <section className="form-card">
                <h2>Delivery address</h2>
                <div className="field-row two">
                  <label className="input">
                    <span>Full name</span>
                    <input type="text" name="name" required placeholder="Alex Morgan" autoComplete="name" />
                  </label>
                  <label className="input">
                    <span>Phone</span>
                    <input type="tel" name="phone" required placeholder="+1 555 0100" autoComplete="tel" />
                  </label>
                </div>
                <label className="input">
                  <span>Address</span>
                  <input type="text" name="address" required placeholder="12 Market Street" autoComplete="street-address" />
                </label>
                <div className="field-row three">
                  <label className="input">
                    <span>City</span>
                    <input type="text" name="city" required placeholder="Portland" autoComplete="address-level2" />
                  </label>
                  <label className="input">
                    <span>Postcode</span>
                    <input type="text" name="zip" required placeholder="97205" autoComplete="postal-code" />
                  </label>
                  <label className="input">
                    <span>Country</span>
                    <select name="country" defaultValue="United States">
                      {COUNTRIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </section>

              <section className="form-card">
                <h2>
                  Payment <em>Demo only — no charge</em>
                </h2>
                <label className="input">
                  <span>Card number</span>
                  <input
                    type="text"
                    name="card"
                    required
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    autoComplete="cc-number"
                  />
                </label>
                <div className="field-row two">
                  <label className="input">
                    <span>Expiry</span>
                    <input type="text" name="exp" required placeholder="MM / YY" maxLength={7} autoComplete="cc-exp" />
                  </label>
                  <label className="input">
                    <span>CVC</span>
                    <input type="text" name="cvc" required inputMode="numeric" placeholder="123" maxLength={4} autoComplete="cc-csc" />
                  </label>
                </div>
              </section>
            </div>

            <aside className="form-card co-summary">
              <h2>
                Order summary <em>{count} {count === 1 ? 'item' : 'items'}</em>
              </h2>

              <ul className="co-items">
                {items.map((it) => (
                  <li key={`${it.id}-${it.size}`} className="co-item">
                    <div
                      className="co-art"
                      style={{
                        background: `radial-gradient(120% 90% at 50% 30%, ${it.product.color.hex}45, transparent 66%), var(--tile)`,
                      }}
                    >
                      <Garment shape={it.product.shape} hex={it.product.color.hex} />
                    </div>
                    <div>
                      <b>{it.product.name}</b>
                      <small>
                        {it.product.color.name} · V{it.product.version} · Size {it.size} · Qty {it.qty}
                      </small>
                    </div>
                    <strong>${it.product.price * it.qty}</strong>
                  </li>
                ))}
              </ul>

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

              <button type="submit" className="btn btn-accent checkout">
                Place order · ${total}
              </button>
              <p className="co-note">Free delivery over $50 · 30-day returns · Demo store</p>
            </aside>
          </form>
        )}
      </div>
    </section>
  )
}
