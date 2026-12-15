export default function Footer({ onNav, onTrack, onHome }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <button
              className="logo logo-light"
              onClick={onHome}
              aria-label="Northloom, back to top"
            >
              northloom<span>.</span>
            </button>
            <p>
              Modern clothing in 40 colours, cut for the everyday. Every piece has its own model
              name, fit and version. Free delivery on orders over $50.
            </p>
          </div>

          <div>
            <h5>Shop</h5>
            <ul>
              {[
                ['T-Shirts', 'tees'],
                ['Dresses', 'dresses'],
                ['Coats', 'coats'],
                ['Knitwear', 'knitwear'],
              ].map(([label, id]) => (
                <li key={id}>
                  <button onClick={() => onNav({ type: 'category', id })}>{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5>Help</h5>
            <ul>
              <li>
                <button onClick={onTrack}>Track your order</button>
              </li>
              <li>
                <button onClick={onHome}>Delivery &amp; returns</button>
              </li>
              <li>
                <button onClick={onHome}>Size guide</button>
              </li>
              <li>
                <button onClick={onHome}>Contact us</button>
              </li>
            </ul>
          </div>

          <div>
            <h5>About</h5>
            <ul className="footer-plain">
              <li>Our story</li>
              <li>Materials</li>
              <li>Journal</li>
              <li>Stores</li>
            </ul>
          </div>
        </div>

        <p className="footer-word" aria-hidden="true">
          northloom
        </p>

        <div className="footer-bottom">
          <span>© 2026 Northloom. Demo store.</span>
          <span>10,000 pieces · 40 colours · Made to last</span>
        </div>
      </div>
    </footer>
  )
}
