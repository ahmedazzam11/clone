import Garment from '../components/Garment.jsx'

const STEPS = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered']
const DAY = 24 * 60 * 60 * 1000

function fmt(ts) {
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function Tracking({ order, onShop }) {
  if (!order) {
    return (
      <section className="page tracking-page">
        <div className="page-inner">
          <button className="back-link" onClick={onShop}>
            ← Back to shop
          </button>
          <div className="page-head">
            <p className="eyebrow">Order tracking</p>
            <h1>Track your order</h1>
          </div>
          <div className="empty-state">
            <h3>No orders to track yet.</h3>
            <p>When you place an order, it will show up here with its number and delivery steps.</p>
            <button className="btn btn-accent" onClick={onShop}>
              Start shopping
            </button>
          </div>
        </div>
      </section>
    )
  }

  const count = order.items.reduce((s, i) => s + i.qty, 0)
  const step = Math.min(STEPS.length - 1, order.step || 0)
  const stepTs = [0, 1, 2, 4, 5].map((d) => order.placedAt + d * DAY)

  return (
    <section className="page tracking-page">
      <div className="page-inner">
        <button className="back-link" onClick={onShop}>
          ← Back to shop
        </button>

        <div className="page-head">
          <p className="eyebrow">Order tracking</p>
          <h1>Your order is on its way.</h1>
        </div>

        <div className="track-grid">
          <div className="track-card">
            <div className="track-top">
              <div>
                <span>Order number</span>
                <b>{order.id}</b>
              </div>
              <span className="status-chip">{STEPS[step]}</span>
            </div>

            <div className="track-eta">
              <span>Estimated delivery</span>
              <b>
                {fmt(order.etaFrom)} – {fmt(order.etaTo)}
              </b>
            </div>

            <ol className="timeline">
              {STEPS.map((s, i) => (
                <li key={s} className={i <= step ? 'done' : ''}>
                  {s}
                  <small>{i <= step ? fmt(stepTs[i]) : `ETA ${fmt(stepTs[i])}`}</small>
                </li>
              ))}
            </ol>

            <div className="track-info">
              <div>
                <span>Delivering to</span>
                <p>
                  {order.customer.name}
                  <br />
                  {order.customer.address}, {order.customer.city} {order.customer.zip}
                  <br />
                  {order.customer.country}
                </p>
              </div>
              <div>
                <span>Updates sent to</span>
                <p>{order.customer.email}</p>
                <span className="track-placed">Placed on {fmt(order.placedAt)}</span>
              </div>
            </div>

            <p className="track-note">
              This is a demo store, so this tracker is a preview. No parcel is being sent.
            </p>
          </div>

          <aside className="form-card track-side">
            <h2>
              Items in this order <em>{count} {count === 1 ? 'piece' : 'pieces'}</em>
            </h2>

            <ul className="co-items">
              {order.items.map((it) => (
                <li key={`${it.id}-${it.size}`} className="co-item">
                  <div
                    className="co-art"
                    style={{
                      background: `radial-gradient(120% 90% at 50% 30%, ${it.color.hex}45, transparent 66%), var(--tile)`,
                    }}
                  >
                    <Garment shape={it.shape} hex={it.color.hex} />
                  </div>
                  <div>
                    <b>{it.name}</b>
                    <small>
                      {it.color.name} · V{it.version} · Size {it.size} · Qty {it.qty}
                    </small>
                  </div>
                  <strong>${it.price * it.qty}</strong>
                </li>
              ))}
            </ul>

            <div className="sum">
              <span>Subtotal</span>
              <b>${order.subtotal}</b>
            </div>
            <div className="sum">
              <span>Delivery</span>
              <b>{order.shipping === 0 ? 'Free' : `$${order.shipping}`}</b>
            </div>
            <div className="sum total">
              <span>Total paid</span>
              <b>${order.total}</b>
            </div>

            <button className="btn btn-accent checkout" onClick={onShop}>
              Continue shopping
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
