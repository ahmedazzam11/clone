import { useEffect } from "react";
const ease = (from, to, k = 0.075) => from + (to - from) * k;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// One animation loop that eases every scroll and pointer value, so nothing jumps.
export function useMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, frame;
    const point = (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; };
    const loop = () => {
      x = ease(x, tx); y = ease(y, ty);
      const root = document.documentElement.style;
      root.setProperty("--mx", x.toFixed(4)); root.setProperty("--my", y.toFixed(4));
      document.querySelectorAll("[data-p]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const target = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
        el._p = ease(el._p ?? target, target);
        el.style.setProperty("--p", el._p.toFixed(4));
      });
      const pin = document.querySelector("[data-pin]");
      if (pin && innerWidth > 760) {
        const r = pin.getBoundingClientRect(), track = pin.querySelector(".track");
        const target = clamp(-r.top / (r.height - innerHeight), 0, 1);
        pin._g = ease(pin._g ?? target, target);
        track.style.transform = `translate3d(${-pin._g * (track.scrollWidth - pin.clientWidth)}px,0,0)`;
      }
      frame = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", point);
    loop();
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", point); };
  }, []);
}
