import { useEffect, useRef } from 'react'
import { PRODUCTS } from '../data/products.js'
import Garment from './Garment.jsx'

function pick(category, colorName) {
  return (
    PRODUCTS.find((p) => p.category === category && p.color.name === colorName) ||
    PRODUCTS.find((p) => p.category === category)
  )
}

const CARDS = [
  { product: pick('coats', 'Camel'), cls: 'fc-1', tag: 'Outerwear' },
  { product: pick('dresses', 'Rust'), cls: 'fc-2', tag: 'Dresses' },
  { product: pick('knitwear', 'Sage'), cls: 'fc-3', tag: 'Knitwear' },
  { product: pick('jackets', 'Navy'), cls: 'fc-4', tag: 'Jackets' },
]

export default function Hero({ onShop, onNewIn }) {
  const stageRef = useRef(null)
  const sceneRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    const stage = stageRef.current
    if (!scene || !stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let raf = 0
    let lastMove = 0

    const onMove = (e) => {
      const r = stage.getBoundingClientRect()
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2))
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2))
      lastMove = performance.now()
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      lastMove = 0
    }

    const tick = (now) => {
      // When the pointer rests, drift slowly so the scene stays alive.
      if (now - lastMove > 2600) {
        tx = Math.sin(now / 4200) * 0.55
        ty = Math.cos(now / 5300) * 0.35
      }
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      const par = Math.min(window.scrollY, 1100) * 0.06
      scene.style.transform = `translate3d(0, ${par.toFixed(1)}px, 0) rotateX(${(-cy * 7).toFixed(2)}deg) rotateY(${(cx * 11).toFixed(2)}deg)`
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-rise" style={{ '--d': '80ms' }}>
            New season · Autumn 2026
          </p>

          <h1>
            <span className="line">
              <span style={{ '--d': '150ms' }}>Good clothes.</span>
            </span>
            <span className="line">
              <span style={{ '--d': '270ms' }}>
                <em>Better days.</em>
              </span>
            </span>
          </h1>

          <p className="lead">
            10,000 pieces, no two alike. Every item has its own model name, fit, fabric and
            version — pick the one that is yours. Free delivery on orders over $50.
          </p>

          <div className="hero-actions">
            <button className="btn btn-accent" onClick={onShop}>
              Shop the collection
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="btn btn-ghost" onClick={onNewIn}>
              See what&apos;s new
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <b>10,000</b>
              <span>unique pieces</span>
            </div>
            <div>
              <b>40</b>
              <span>colours to pick</span>
            </div>
            <div>
              <b>9</b>
              <span>versions each</span>
            </div>
            <div>
              <b>$50+</b>
              <span>ships free</span>
            </div>
          </div>
        </div>

        <div className="stage" ref={stageRef} aria-hidden="true">
          <div className="stage-scene" ref={sceneRef}>
            <div className="stage-glow" />
            <div className="stage-orbit" />
            <div className="stage-ring" />

            {CARDS.map(({ product, cls, tag }, i) => (
              <article className={`float-card ${cls}`} key={cls} style={{ '--delay': `${i * -1.5}s` }}>
                <div className="float-inner">
                  <div
                    className="float-art"
                    style={{
                      background: `radial-gradient(120% 90% at 50% 30%, ${product.color.hex}45, transparent 66%), var(--tile)`,
                    }}
                  >
                    <Garment shape={product.shape} hex={product.color.hex} />
                  </div>
                  <div className="float-meta">
                    <span>
                      {tag} · V{product.version}
                    </span>
                    <b>${product.price}</b>
                  </div>
                </div>
              </article>
            ))}

            <div className="stage-tag stage-tag-a">10,000 unique pieces</div>
            <div className="stage-tag stage-tag-b">
              <i style={{ background: '#b5502a' }} />
              <i style={{ background: '#c19a6b' }} />
              <i style={{ background: '#2f4a3a' }} />
              40 colours
            </div>
          </div>
        </div>
      </div>

      <div className="hero-foot">
        <span className="hero-pill">Free delivery over $50</span>
        <span className="hero-pill">30-day easy returns</span>
        <span className="hero-pill">Own model, fit &amp; version</span>
        <button className="scroll-cue" onClick={onShop} aria-label="Scroll to the collection">
          <span>Scroll to explore</span>
          <i>↓</i>
        </button>
      </div>
    </section>
  )
}
