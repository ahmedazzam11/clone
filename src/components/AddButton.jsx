import { useRef } from 'react'

// One control for the product card and the quick view.
// Not in the bag: a solid "Add to bag" button.
// In the bag: a transparent pill with − qty + inside, so the shopper can
// add more or remove right there. At 0 it turns back into "Add to bag".
export default function AddButton({ product, size, qty, onAdd, onQty, artRef, className = '', label = 'Add to bag' }) {
  const ref = useRef(null)

  const source = () => (artRef && artRef.current) || ref.current

  if (qty > 0) {
    return (
      <div className={`add-btn add-stepper ${className}`} ref={ref}>
        <button
          type="button"
          className="qty-btn"
          onClick={() => onQty(product.id, size, qty - 1)}
          aria-label={qty === 1 ? `Remove ${product.name}, size ${size}` : `Remove one ${product.name}, size ${size}`}
        >
          −
        </button>
        <span className="add-qty" key={qty} aria-live="polite">
          <b>{qty}</b> in bag
        </span>
        <button
          type="button"
          className="qty-btn"
          onClick={() => onQty(product.id, size, qty + 1, source())}
          aria-label={`Add one more ${product.name}, size ${size}`}
        >
          +
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      ref={ref}
      className={`add-btn add-main ${className}`}
      onClick={() => onAdd(product, size, 1, source())}
      aria-label={`${label} — ${product.name}, size ${size}`}
    >
      {label}
    </button>
  )
}
