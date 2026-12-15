import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS, MAX_PRICE, COLORS, SIZES } from './data/products.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Filters from './components/Filters.jsx'
import ProductCard from './components/ProductCard.jsx'
import QuickView from './components/QuickView.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import Reveal from './components/Reveal.jsx'
import Checkout from './pages/Checkout.jsx'
import Tracking from './pages/Tracking.jsx'
import { flyToCart } from './fly.js'

const PAGE_SIZE = 24
const CART_KEY = 'northloom-cart-v2'
const ORDERS_KEY = 'northloom-orders-v1'
const THEME_KEY = 'northloom-theme-v1'
const DAY = 24 * 60 * 60 * 1000

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'rating', label: 'Top rated' },
  { id: 'name', label: 'Name: A–Z' },
]

const DEFAULT_FILTERS = {
  category: 'all',
  color: null,
  size: null,
  maxPrice: MAX_PRICE,
  sort: 'featured',
}

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
    if (!Array.isArray(raw)) return []
    return raw
      .filter(
        (it) =>
          it &&
          Number.isInteger(it.id) &&
          it.id >= 1 &&
          it.id <= PRODUCTS.length &&
          typeof it.size === 'string' &&
          SIZES.includes(it.size) &&
          Number.isInteger(it.qty) &&
          it.qty > 0,
      )
      .map((it) => ({ id: it.id, size: it.size, qty: Math.min(9, it.qty) }))
  } catch {
    return []
  }
}

function loadOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter((o) => o && typeof o.id === 'string' && Array.isArray(o.items)) : []
  } catch {
    return []
  }
}

function initialTheme() {
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'dark' ? 'dark' : 'light'
}

function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [page, arg] = raw.split('/')
  if (page === 'checkout') return { page: 'checkout' }
  if (page === 'tracking') return { page: 'tracking', id: arg ? decodeURIComponent(arg) : null }
  return { page: 'home' }
}

function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = new Set([1, total, current, current - 1, current + 1])
  if (current <= 3) [2, 3, 4].forEach((p) => pages.add(p))
  if (current >= total - 2) [total - 3, total - 2, total - 1].forEach((p) => pages.add(p))
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const out = []
  let prev = 0
  for (const p of sorted) {
    if (p - prev > 1) out.push(`gap-${prev}`)
    out.push(p)
    prev = p
  }
  return out
}

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [theme, setTheme] = useState(initialTheme)

  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [orders, setOrders] = useState(loadOrders)

  const [quick, setQuick] = useState(null)
  const [toast, setToast] = useState(null)
  const [bumpKey, setBumpKey] = useState(0)
  const toastTimer = useRef(null)

  /* ---------- routing & theme ---------- */

  useEffect(() => {
    const onHash = () => setRoute(parseRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route.page, route.id])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* storage can be blocked; the theme still works for this visit */
    }
  }, [theme])

  const go = useCallback((path) => {
    const next = path === 'home' ? '#/' : `#/${path}`
    if (window.location.hash === next) setRoute(parseRoute())
    else window.location.hash = next
  }, [])

  /* ---------- derived data ---------- */

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const tokens = q ? q.split(/\s+/) : []
    const narrowed =
      filters.category !== 'all' ||
      tokens.length > 0 ||
      filters.color !== null ||
      filters.size !== null ||
      filters.maxPrice < MAX_PRICE

    let list = PRODUCTS
    if (narrowed) {
      list = PRODUCTS.filter((p) => {
        if (filters.category !== 'all' && p.category !== filters.category) return false
        if (filters.color && p.color.name !== filters.color) return false
        if (filters.size && !p.sizes.includes(filters.size)) return false
        if (p.price > filters.maxPrice) return false
        if (tokens.length && !tokens.every((t) => p.search.includes(t))) return false
        return true
      })
    }

    if (filters.sort !== 'featured') {
      list = [...list]
      if (filters.sort === 'newest') list.sort((a, b) => a.added - b.added)
      else if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price)
      else if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price)
      else if (filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
      else if (filters.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    }
    return list
  }, [query, filters])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const to = Math.min(filtered.length, safePage * PAGE_SIZE)

  const cartItems = useMemo(
    () =>
      cart
        .map((it) => ({ ...it, product: PRODUCTS[it.id - 1] }))
        .filter((it) => it.product && it.product.sizes.includes(it.size)),
    [cart],
  )
  const cartCount = cartItems.reduce((s, it) => s + it.qty, 0)
  const subtotal = cartItems.reduce((s, it) => s + it.product.price * it.qty, 0)
  // The store promises free delivery over $50, so the delivery fee follows the same rule.
  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 5
  const total = subtotal + shipping

  const qtyOf = useCallback(
    (id, size) => {
      const found = cart.find((x) => x.id === id && x.size === size)
      return found ? found.qty : 0
    },
    [cart],
  )

  const filterCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.color ? 1 : 0) +
    (filters.size ? 1 : 0) +
    (filters.maxPrice < MAX_PRICE ? 1 : 0) +
    (query.trim() ? 1 : 0)

  /* ---------- effects ---------- */

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      /* storage can be blocked; the cart still works for this visit */
    }
  }, [cart])

  useEffect(() => {
    const locked = Boolean(quick) || cartOpen
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [quick, cartOpen])

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  /* ---------- actions ---------- */

  const scrollToShop = useCallback((smooth = true) => {
    const el = document.getElementById('shop')
    if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  }, [])

  const goShop = useCallback(() => {
    if (route.page !== 'home') {
      go('home')
      setTimeout(() => scrollToShop(false), 120)
    } else {
      scrollToShop()
    }
    setCartOpen(false)
  }, [route.page, go, scrollToShop])

  const goHome = useCallback(() => {
    if (route.page !== 'home') go('home')
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route.page, go])

  const handleQuery = (value) => {
    const wasEmpty = query.trim() === ''
    setQuery(value)
    setPage(1)
    if (route.page !== 'home') {
      go('home')
    } else if (wasEmpty && value.trim().length === 1) {
      scrollToShop()
    }
  }

  const handleFilters = (next) => {
    setFilters(next)
    setPage(1)
  }

  const clearFilters = () => {
    setFilters((f) => ({ ...DEFAULT_FILTERS, sort: f.sort }))
    setQuery('')
    setPage(1)
  }

  const handleNav = ({ type, id }) => {
    if (type === 'all') setFilters((f) => ({ ...DEFAULT_FILTERS, sort: 'featured' }))
    else if (type === 'new') setFilters({ ...DEFAULT_FILTERS, sort: 'newest' })
    else setFilters({ ...DEFAULT_FILTERS, category: id })
    setQuery('')
    setPage(1)
    goShop()
  }

  const goPage = (n) => {
    setPage(Math.min(totalPages, Math.max(1, n)))
    scrollToShop()
  }

  const showToast = useCallback((product, size, qty = 1) => {
    setToast({
      key: Date.now(),
      title: `Added to bag · ${product.name}`,
      text: `Size ${size} · V${product.version} · $${product.price * qty}`,
    })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const addToCart = useCallback((product, size, qty = 1, sourceEl = null) => {
    setCart((prev) => {
      const i = prev.findIndex((x) => x.id === product.id && x.size === size)
      if (i >= 0) {
        const next = [...prev]
        next[i] = { ...next[i], qty: Math.min(9, next[i].qty + qty) }
        return next
      }
      return [...prev, { id: product.id, size, qty: Math.min(9, qty) }]
    })
    setBumpKey((k) => k + 1)
    if (sourceEl) flyToCart(sourceEl, document.getElementById('cart-btn'))
    showToast(product, size, qty)
  }, [showToast])

  // Used by the card and quick view buttons: add more, or remove at 0.
  const adjustQty = useCallback(
    (id, size, qty, sourceEl = null) => {
      const product = PRODUCTS[id - 1]
      setCart((prev) => {
        if (qty <= 0) return prev.filter((x) => !(x.id === id && x.size === size))
        return prev.map((x) => (x.id === id && x.size === size ? { ...x, qty: Math.min(9, qty) } : x))
      })
      if (qty > 0) {
        setBumpKey((k) => k + 1)
        if (sourceEl) flyToCart(sourceEl, document.getElementById('cart-btn'))
        if (product) showToast(product, size, qty)
      }
    },
    [showToast],
  )

  const setQty = (id, size, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((x) => !(x.id === id && x.size === size))
        : prev.map((x) => (x.id === id && x.size === size ? { ...x, qty: Math.min(9, qty) } : x)),
    )
  }

  const removeItem = (id, size) => {
    setCart((prev) => prev.filter((x) => !(x.id === id && x.size === size)))
  }

  const openCheckout = () => {
    setCartOpen(false)
    go('checkout')
  }

  const placeOrder = (customer) => {
    if (cartItems.length === 0) return
    const now = Date.now()
    const order = {
      id: `NL-${Math.floor(100000 + Math.random() * 899999)}`,
      placedAt: now,
      etaFrom: now + 4 * DAY,
      etaTo: now + 6 * DAY,
      step: 0,
      subtotal,
      shipping,
      total,
      customer,
      items: cartItems.map((it) => ({
        id: it.id,
        size: it.size,
        qty: it.qty,
        name: it.product.name,
        price: it.product.price,
        shape: it.product.shape,
        color: it.product.color,
        version: it.product.version,
        fit: it.product.fit,
      })),
    }
    const next = [order, ...orders].slice(0, 20)
    setOrders(next)
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(next))
    } catch {
      /* storage can be blocked; tracking still works for this visit */
    }
    setCart([])
    go(`tracking/${order.id}`)
  }

  const pages = pageList(safePage, totalPages)
  const trackedOrder =
    route.page === 'tracking'
      ? orders.find((o) => o.id === route.id) || (route.id ? null : orders[0] || null)
      : null

  return (
    <>
      {/* Shared gradients for the garment pictures */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="g-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>
        </defs>
      </svg>

      <Header
        query={query}
        onQuery={handleQuery}
        onSearchSubmit={() => {
          setPage(1)
          if (route.page !== 'home') go('home')
          else scrollToShop()
        }}
        cartCount={cartCount}
        bumpKey={bumpKey}
        onOpenCart={() => setCartOpen(true)}
        onNav={handleNav}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onHome={goHome}
      />

      <main>
        {route.page === 'home' && (
          <>
            <Hero onShop={() => scrollToShop()} onNewIn={() => handleNav({ type: 'new' })} />

            <div className="band" aria-hidden="true">
              <div className="band-track">
                {[0, 1].map((k) => (
                  <div className="band-group" key={k}>
                    {[
                      'New season',
                      '10,000 unique pieces',
                      '40 colours',
                      'Own model & version',
                      'Free delivery over $50',
                      '30-day returns',
                    ].map((t) => (
                      <span key={t}>
                        {t} <em>✦</em>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <section className="shop" id="shop" aria-label="Shop the collection">
              <Reveal className="shop-head">
                <div>
                  <p className="eyebrow">The collection</p>
                  <h2>
                    Find your <em>next favourite.</em>
                  </h2>
                </div>
                <p className="shop-note">
                  Ten thousand distinct pieces. Each one has its own model name, fit, fabric and
                  version, from XS to XXL in 40 colours. Filter, sort or search to find yours.
                </p>
              </Reveal>

              <div className="shop-layout">
                <Filters
                  filters={filters}
                  onChange={handleFilters}
                  onClear={clearFilters}
                  open={filtersOpen}
                />

                <div className="shop-main">
                  <div className="toolbar">
                    <button
                      className="filter-toggle"
                      onClick={() => setFiltersOpen((v) => !v)}
                      aria-expanded={filtersOpen}
                    >
                      {filtersOpen ? 'Hide filters' : 'Filters'}
                      {filterCount > 0 && <b>{filterCount}</b>}
                    </button>

                    <p className="result-count" aria-live="polite">
                      Showing <b>{from}–{to}</b> of <b>{filtered.length.toLocaleString('en-US')}</b>{' '}
                      pieces
                    </p>

                    <div className="toolbar-right">
                      <label className="select-wrap">
                        <span className="sr-only">Sort products</span>
                        <select
                          value={filters.sort}
                          onChange={(e) => handleFilters({ ...filters, sort: e.target.value })}
                        >
                          {SORTS.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>

                  {pageItems.length === 0 ? (
                    <div className="empty-state">
                      <h3>No pieces match those filters.</h3>
                      <p>Try a different colour, size or word. The full range has 10,000 pieces.</p>
                      <button className="btn btn-accent" onClick={clearFilters}>
                        Clear all filters
                      </button>
                    </div>
                  ) : (
                    <div
                      className="grid"
                      key={`${safePage}|${filters.category}|${filters.color}|${filters.size}|${filters.maxPrice}|${filters.sort}|${query}`}
                    >
                      {pageItems.map((product, i) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={i}
                          qtyOf={qtyOf}
                          onOpen={setQuick}
                          onAdd={addToCart}
                          onQty={adjustQty}
                        />
                      ))}
                    </div>
                  )}

                  {totalPages > 1 && (
                    <nav className="pager" aria-label="Product pages">
                      <button
                        onClick={() => goPage(safePage - 1)}
                        disabled={safePage === 1}
                        aria-label="Previous page"
                      >
                        ← Prev
                      </button>
                      {pages.map((p) =>
                        typeof p === 'number' ? (
                          <button
                            key={p}
                            className={p === safePage ? 'on' : ''}
                            onClick={() => goPage(p)}
                            aria-current={p === safePage ? 'page' : undefined}
                            aria-label={`Page ${p}`}
                          >
                            {p}
                          </button>
                        ) : (
                          <span className="gap" key={p} aria-hidden="true">
                            …
                          </span>
                        ),
                      )}
                      <button
                        onClick={() => goPage(safePage + 1)}
                        disabled={safePage === totalPages}
                        aria-label="Next page"
                      >
                        Next →
                      </button>
                    </nav>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {route.page === 'checkout' && (
          <Checkout
            items={cartItems}
            subtotal={subtotal}
            shipping={shipping}
            total={total}
            onBack={goShop}
            onPlace={placeOrder}
          />
        )}

        {route.page === 'tracking' && <Tracking order={trackedOrder} onShop={goShop} />}
      </main>

      <Footer onNav={handleNav} onTrack={() => go('tracking')} onHome={goHome} />

      {quick && (
        <QuickView
          key={quick.id}
          product={quick}
          qtyOf={qtyOf}
          onClose={() => setQuick(null)}
          onAdd={addToCart}
          onQty={adjustQty}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        onClose={() => setCartOpen(false)}
        onQty={setQty}
        onRemove={removeItem}
        onCheckout={openCheckout}
      />

      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
        {toast && (
          <>
            <span className="toast-mark">✓</span>
            <div>
              <b>{toast.title}</b>
              <span>{toast.text}</span>
            </div>
          </>
        )}
      </div>
    </>
  )
}
