import { useEffect, useState } from "react";
import Photo from "./Photo.jsx";
import { useMotion } from "./motion.js";
import { PRODUCTS, IMAGES, CATEGORIES, SIZES, CURRENCY, BRAND } from "./data.js";

const STYLES = [["Everyday basics", "Tops"], ["Smart and sharp", "Bottoms"], ["Layered up", "Outerwear"], ["Soft and cozy", "Knitwear"]];
const money = (n) => `${n} ${CURRENCY}`;
const read = () => location.hash.slice(1) || "home";
// A mosaic of many different shots of one piece
const SPANS = ["big", "", "", "tall", "", "wide", "", "tall", "", "", "wide"];
function Gallery({ p, onZoom }) {
  return (
    <div className="mosaic">
      {SPANS.map((s, k) => {
        const q = { ...p, id: p.id + k, image: IMAGES[(p.id + k) % 4], ox: (p.ox + k * 37) % 100, oy: (p.oy + k * 61) % 100, z: k ? 1.05 + ((k * 7 + p.id) % 6) / 12 : 1 };
        return <button key={k} className={"tile " + s} aria-label={`Zoom photo ${k + 1}`} onClick={() => onZoom(q)}><Photo p={q} /></button>;
      })}
    </div>
  );
}

// A small photo flies from the product into the cart button
function fly(src) {
  const from = document.querySelector(".mosaic .tile")?.getBoundingClientRect();
  const to = document.querySelector(".pill")?.getBoundingClientRect();
  if (!from || !to || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const d = document.createElement("div");
  d.className = "fly";
  d.style.cssText = `background-image:url(${src}?fm=jpg&q=60&w=200&auto=format&fit=crop);left:${from.left + from.width / 2 - 40}px;top:${from.top + from.height / 2 - 40}px`;
  document.body.appendChild(d);
  const dx = to.left + to.width / 2 - from.left - from.width / 2, dy = to.top + to.height / 2 - from.top - from.height / 2;
  d.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0.4 }], { duration: 800, easing: "cubic-bezier(.5,0,.8,.4)" }).onfinish = () => d.remove();
}

const Price = ({ p }) => <>{money(p.price)} {p.old > 0 && <s>{money(p.old)}</s>}</>;

// Card that leans toward the pointer
function Tilt({ children, className = "", ...props }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 16}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 16}deg)`;
  };
  return <a {...props} className={"card " + className} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>{children}</a>;
}
const Item = ({ p }) => <Tilt href={"#product-" + p.id}><Photo p={p} /><h3>{p.name}</h3><p>{p.category} · ★ {p.rating} · <Price p={p} /></p></Tilt>;
const Grid = ({ list }) => <div className="grid">{list.map((p) => <Item key={p.id} p={p} />)}</div>;

export default function App() {
  const [route, setRoute] = useState(read);
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem("nl-cart")) || {}; } catch { return {}; } });
  const [popup, setPopup] = useState(null);
  const [zoom, setZoom] = useState(null);
  const [category, setCategory] = useState("All");
  const [style, setStyle] = useState(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");
  const [shown, setShown] = useState(24);
  const [size, setSize] = useState("M");
  const [open, setOpen] = useState(false);
  useMotion();

  useEffect(() => {
    const go = () => { setRoute(read()); setOpen(false); scrollTo(0, 0); };
    addEventListener("hashchange", go);
    return () => removeEventListener("hashchange", go);
  }, []);

  const [page, id] = route.split("-");
  const p = PRODUCTS[id] || PRODUCTS[0];
  useEffect(() => { try { localStorage.setItem("nl-cart", JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { if (popup) { const t = setTimeout(() => setPopup(null), 4500); return () => clearTimeout(t); } }, [popup]);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && (setZoom(null), setOpen(false), setPopup(null));
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, []);
  useEffect(() => { document.title = (page === "product" ? p.name : page === "home" ? "Modern essentials" : page[0].toUpperCase() + page.slice(1)) + " | " + BRAND; }, [route]);
  const items = Object.entries(cart).filter(([, q]) => q > 0).map(([key, q]) => ({ ...PRODUCTS[key.split("|")[0]], size: key.split("|")[1], key, q }));
  const count = items.reduce((s, x) => s + x.q, 0);
  const total = items.reduce((s, x) => s + x.q * x.price, 0);
  const add = (key, n) => setCart((c) => ({ ...c, [key]: Math.max(0, (c[key] || 0) + n) }));
  const empty = <p>Your cart is empty. <a href="#shop"><u>Start shopping</u></a>.</p>;

  const lines = items.map((x) => (
    <div key={x.key} className="line box">
      <span>{x.name}<small> · {x.size}</small></span>
      <span className="qty"><button aria-label="Less" onClick={() => add(x.key, -1)}>−</button>{x.q}<button aria-label="More" onClick={() => add(x.key, 1)}>+</button></span>
      <span>{money(x.q * x.price)}</span>
    </div>
  ));

  return (
    <>
      <header>
        <a className="logo" href="#home">{BRAND}</a>
        <nav><a href="#shop">Shop</a><a href="#login">Account</a><button className="pill" onClick={() => setOpen(true)}>Cart<span className="badge" key={count}>{count}</span></button></nav>
      </header>
      <main key={route}>
        {page === "home" && <>
          <section className="cover" data-p="">
            <img src={`${PRODUCTS[0].image}?fm=jpg&q=75&w=1800&auto=format&fit=crop`} alt="" onError={(e) => e.currentTarget.remove()} />
            <div className="rise">
              <p className="eyebrow">New season</p>
              <h1>{BRAND}</h1>
              <p>{PRODUCTS.length.toLocaleString()} pieces in 40 colors, made to be worn on repeat.</p>
              <a className="btn" href="#shop">Shop the collection</a>
            </div>
          </section>
          <div className="marquee" aria-hidden="true"><div>{"Tops · Bottoms · Outerwear · Knitwear · Dresses · ".repeat(6)}</div></div>
          <section className="finder">
            <h2>Shop by style</h2>
            <p>Pick the look you are after.</p>
            <div className="chips">{STYLES.map(([label, cat]) => <button key={cat} className={style === cat ? "on" : ""} onClick={() => setStyle(cat)}>{label}</button>)}</div>
            {style && (() => { const m = PRODUCTS.find((x) => x.category === style); return (
              <Tilt key={style} href={"#product-" + m.id} className="pick"><Photo p={m} /><div><h3>{m.name}</h3><p>{m.fit} fit, {m.fabric.toLowerCase()}.</p><span className="btn">View piece</span></div></Tilt>
            ); })()}
          </section>
          <section className="pin" data-pin="">
            <div className="sticky">
              <h2>Scroll through the collection</h2>
              <div className="track">{PRODUCTS.filter((_, i) => i % 104 === 3).slice(0, 10).map((s) => <Item key={s.id} p={s} />)}</div>
            </div>
          </section>
          {CATEGORIES.slice(1).map((c) => { const s = PRODUCTS.find((x) => x.category === c); return (
            <section key={c} className="story">
              <Photo p={s} move />
              <div className="slide" data-p="">
                <h2>{c}</h2>
                <dl><dt>Fabric</dt><dd>{s.fabric}</dd><dt>Fit</dt><dd>{s.fit}</dd><dt>From</dt><dd>{money(s.price)}</dd></dl>
                <a className="btn ghost" href="#shop" onClick={() => setCategory(c)}>Shop {c.toLowerCase()}</a>
              </div>
            </section>
          ); })}
        </>}

        {page === "shop" && (() => {
          const q = query.trim().toLowerCase();
          const list = PRODUCTS.filter((x) => (category === "All" || x.category === category) && (!q || x.name.toLowerCase().includes(q)));
          if (sort === "low") list.sort((x, y) => x.price - y.price);
          if (sort === "high") list.sort((x, y) => y.price - x.price);
          if (sort === "top") list.sort((x, y) => y.rating - x.rating);
          return <>
            <h2>All clothing</h2>
            <div className="tools">
              <input placeholder="Search, for example olive hoodie" aria-label="Search" value={query} onChange={(e) => { setQuery(e.target.value); setShown(24); }} />
              <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="new">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="top">Top rated</option>
              </select>
            </div>
            <div className="chips">{CATEGORIES.map((c) => <button key={c} className={c === category ? "on" : ""} onClick={() => { setCategory(c); setShown(24); }}>{c}</button>)}</div>
            <p>{list.length.toLocaleString()} pieces</p>
            <Grid list={list.slice(0, shown)} />
            {shown < list.length && <button className="btn more" onClick={() => setShown(shown + 24)}>Show more</button>}
          </>;
        })()}

        {page === "product" && <>
          <section className="pdp">
            <Gallery p={p} onZoom={setZoom} />
            <div className="info">
              <p className="eyebrow">{p.category}</p>
              <h1>{p.name}</h1>
              <h3><Price p={p} /></h3>
              <p>★ {p.rating} · <span className="swatch" style={{ background: p.color }} /> {p.colorName}</p>
              <p>Size</p>
              <div className="chips">{SIZES.map((s) => <button key={s} className={s === size ? "on" : ""} onClick={() => setSize(s)}>{s}</button>)}</div>
              <ol className="notes"><li><small>Fabric</small>{p.fabric}</li><li><small>Fit</small>{p.fit}</li><li><small>Care</small>Machine wash cold</li></ol>
              <button className="btn" onClick={() => { add(p.id + "|" + size, 1); fly(p.image); setPopup({ ...p, size }); }}>Add to cart</button>
            </div>
          </section>
          <h2>You may also like</h2>
          <Grid list={PRODUCTS.filter((x) => x.category === p.category && x !== p).slice(0, 4)} />
        </>}

        {page === "cart" && <>
          <h2>Your cart</h2>
          {!count ? empty : <>{lines}<p className="line total"><span>Total</span><span>{money(total)}</span></p><a className="btn" href="#checkout">Checkout</a></>}
        </>}

        {page === "checkout" && (count ? <>
          <h2>Checkout</h2>
          <div className="split">
            <form onSubmit={(e) => { e.preventDefault(); setCart({}); location.hash = "done"; }}>
              <input required placeholder="Full name" aria-label="Full name" />
              <input required type="tel" placeholder="Phone" aria-label="Phone" />
              <input required placeholder="Delivery address" aria-label="Delivery address" />
              <p>Payment: cash on delivery</p>
              <button className="btn">Place order</button>
            </form>
            <aside className="box">{items.map((x) => <p key={x.key} className="line"><span>{x.name} ({x.size}) × {x.q}</span><span>{money(x.q * x.price)}</span></p>)}<p className="line total"><span>Total</span><span>{money(total)}</span></p></aside>
          </div>
        </> : empty)}

        {page === "done" && <><h2>Thank you, your order is in.</h2><p>This is a demo, so nothing was sent.</p><a className="btn" href="#home">Back home</a></>}

        {page === "login" && <form onSubmit={(e) => { e.preventDefault(); location.hash = "home"; }}>
          <h2>Welcome back</h2>
          <input required type="email" placeholder="Email" aria-label="Email" />
          <input required type="password" placeholder="Password" aria-label="Password" />
          <button className="btn">Log in</button>
        </form>}
      </main>

      {popup && (
        <div className="popup" role="status">
          <Photo p={popup} />
          <div>
            <b>Added to cart</b>
            <p>{popup.name} · {popup.size}</p>
            <div className="chips">
              <button className="btn" onClick={() => { setPopup(null); setOpen(true); }}>View cart ({count})</button>
              <a className="btn ghost" href="#checkout" onClick={() => setPopup(null)}>Checkout</a>
            </div>
          </div>
        </div>
      )}
      {zoom && <div className="lightbox" onClick={() => setZoom(null)}><Photo p={zoom} className="zoomed" /></div>}
      <div className={"scrim" + (open ? " on" : "")} onClick={() => setOpen(false)} />
      <aside className={"drawer" + (open ? " open" : "")} aria-hidden={!open}>
        <div className="line"><h3>Your cart</h3><button aria-label="Close cart" onClick={() => setOpen(false)}>✕</button></div>
        {!count ? <p>Your cart is empty.</p> : <>{lines}<p className="line total"><span>Total</span><span>{money(total)}</span></p><a className="btn" href="#checkout">Checkout</a></>}
      </aside>
      <footer><span className="logo">{BRAND}</span><span>{PRODUCTS.length.toLocaleString()} pieces</span></footer>
    </>
  );
}
