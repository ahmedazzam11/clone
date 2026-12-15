import { useEffect, useRef } from 'react'

// Smooth 3D tilt. Pointer position sets a target angle. A rAF loop eases the
// current angle toward the target and writes CSS variables on the element.
export function useTilt(max = 8) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return

    let raf = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let running = false

    const apply = () => {
      cx += (tx - cx) * 0.18
      cy += (ty - cy) * 0.18
      el.style.setProperty('--ty', `${cx.toFixed(2)}deg`)
      el.style.setProperty('--tx', `${cy.toFixed(2)}deg`)
      if (running || Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) {
        raf = requestAnimationFrame(apply)
      } else {
        raf = 0
        el.classList.remove('tilt')
        el.style.removeProperty('--ty')
        el.style.removeProperty('--tx')
      }
    }

    const move = (e) => {
      if (e.pointerType === 'touch') return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      tx = px * max * 2
      ty = -py * max * 2
      el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`)
      if (!raf) raf = requestAnimationFrame(apply)
    }

    const enter = () => {
      running = true
      el.classList.add('tilt')
    }

    const leave = () => {
      running = false
      tx = 0
      ty = 0
      el.classList.remove('tilt')
      if (!raf) raf = requestAnimationFrame(apply)
    }

    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointercancel', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointercancel', leave)
    }
  }, [max])

  return ref
}
