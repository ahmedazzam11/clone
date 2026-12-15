import { CATEGORIES, COLORS, SIZES, PRODUCTS, MAX_PRICE } from '../data/products.js'

const CAT_COUNTS = PRODUCTS.reduce((m, p) => {
  m[p.category] = (m[p.category] || 0) + 1
  return m
}, {})

export default function Filters({ filters, onChange, onClear, open }) {
  const set = (patch) => onChange({ ...filters, ...patch })
  const active = filters.category !== 'all' || filters.color || filters.size || filters.maxPrice < MAX_PRICE
  const fill = `${((filters.maxPrice - 20) / (MAX_PRICE - 20)) * 100}%`

  return (
    <aside className={`filters ${open ? 'open' : ''}`} aria-label="Filter products">
      <div className="filter-head">
        <span className="filter-title">Filters</span>
        {active && (
          <button className="clear-btn" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>

      <div className="filter-block">
        <h4>Category</h4>
        <ul className="cat-list">
          <li>
            <button className={filters.category === 'all' ? 'on' : ''} onClick={() => set({ category: 'all' })}>
              All pieces <span>10,000</span>
            </button>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <button className={filters.category === c.id ? 'on' : ''} onClick={() => set({ category: c.id })}>
                {c.name} <span>{CAT_COUNTS[c.id]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-block">
        <h4>
          Colour {filters.color && <em>{filters.color}</em>}
        </h4>
        <div className="swatches">
          {COLORS.map((c) => (
            <button
              key={c.name}
              title={c.name}
              aria-label={`Colour ${c.name}`}
              aria-pressed={filters.color === c.name}
              className={`swatch ${filters.color === c.name ? 'on' : ''}`}
              style={{ '--c': c.hex }}
              onClick={() => set({ color: filters.color === c.name ? null : c.name })}
            />
          ))}
        </div>
      </div>

      <div className="filter-block">
        <h4>Size</h4>
        <div className="sizes">
          {SIZES.map((s) => (
            <button
              key={s}
              className={filters.size === s ? 'on' : ''}
              aria-pressed={filters.size === s}
              onClick={() => set({ size: filters.size === s ? null : s })}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-block">
        <h4>
          Price <em>up to ${filters.maxPrice}</em>
        </h4>
        <input
          type="range"
          min="20"
          max={MAX_PRICE}
          step="5"
          value={filters.maxPrice}
          onChange={(e) => set({ maxPrice: Number(e.target.value) })}
          className="range"
          style={{ '--fill': fill }}
          aria-label="Maximum price"
        />
        <div className="range-ends">
          <span>$20</span>
          <span>${MAX_PRICE}</span>
        </div>
      </div>
    </aside>
  )
}
