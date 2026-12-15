// Flying product: copies the product picture, lifts it off the page and
// arcs it into the bag button.
export function flyToCart(sourceEl, targetEl) {
  if (!sourceEl || !targetEl || !sourceEl.animate) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const svg = sourceEl.querySelector('svg.garment') || sourceEl
  const s = svg.getBoundingClientRect()
  const to = targetEl.getBoundingClientRect()
  if (!s.width || !s.height) return

  const size = Math.min(120, Math.max(56, s.width * 0.55))
  const chip = document.createElement('div')
  chip.className = 'fly-chip'
  chip.style.left = `${s.left + s.width / 2 - size / 2}px`
  chip.style.top = `${s.top + s.height / 2 - size / 2}px`
  chip.style.width = `${size}px`
  chip.style.height = `${size}px`

  const clone = svg.cloneNode(true)
  clone.removeAttribute('style')
  clone.setAttribute('class', 'garment')
  clone.style.width = '100%'
  chip.appendChild(clone)
  document.body.appendChild(chip)

  const dx = to.left + to.width / 2 - (s.left + s.width / 2)
  const dy = to.top + to.height / 2 - (s.top + s.height / 2)

  const anim = chip.animate(
    [
      { transform: 'translate(0px, 0px) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.4 - 90}px) scale(0.72) rotate(-14deg)`, opacity: 1, offset: 0.48 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.1) rotate(18deg)`, opacity: 0.35 },
    ],
    { duration: 760, easing: 'cubic-bezier(.32,.08,.24,1)' },
  )
  const clean = () => chip.remove()
  anim.onfinish = clean
  anim.oncancel = clean
}
