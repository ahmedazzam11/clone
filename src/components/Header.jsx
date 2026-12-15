import { useEffect, useState } from 'react'

export default function Header({
  query,
  onQuery,
  onSearchSubmit,
  cartCount,
  bumpKey,
  onOpenCart,
  onNav,
  theme,
  onToggleTheme,
  onHome,
}) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-bar">
        <button className="logo" onClick={onHome} aria-label="Northloom, back to top">
          northloom<span>.</span>
        </button>

        <nav className="nav" aria-label="Main">
          <button onClick={() => onNav({ type: 'all' })}>Shop all</button>
          <button onClick={() => onNav({ type: 'new' })}>New in</button>
          <button onClick={() => onNav({ type: 'category', id: 'dresses' })}>Dresses</button>
          <button onClick={() => onNav({ type: 'category', id: 'coats' })}>Outerwear</button>
        </nav>

        <div className="header-right">
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              onSearchSubmit()
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M16.5 16.5 L21 21" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search pieces"
              aria-label="Search products"
            />
          </form>

          <button
            id="theme-btn"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
              </svg>
            )}
          </button>

          <button
            id="cart-btn"
            className="cart-btn"
            onClick={onOpenCart}
            aria-label={`Open bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.5 8h13l1 12h-15l1-12z" />
              <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
            </svg>
            <span className="cart-count" key={bumpKey}>
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
