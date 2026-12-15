// Deterministic catalogue: 10,000 products generated once at start-up.
// No network calls. The same seed always gives the same store.
// Every product has its own model name, version, fit, fabric, weight and SKU.

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const MAX_PRICE = 350

export const COLORS = [
  { name: 'Ivory', hex: '#f1e8d7' },
  { name: 'Cream', hex: '#eadfc8' },
  { name: 'Sand', hex: '#d8c2a0' },
  { name: 'Camel', hex: '#c19a6b' },
  { name: 'Tan', hex: '#b08968' },
  { name: 'Rust', hex: '#b5502a' },
  { name: 'Terracotta', hex: '#c26a4a' },
  { name: 'Clay', hex: '#a85a3f' },
  { name: 'Brick', hex: '#963a2b' },
  { name: 'Wine', hex: '#6e2a3a' },
  { name: 'Plum', hex: '#5a3757' },
  { name: 'Mulberry', hex: '#7a3b5c' },
  { name: 'Rose', hex: '#c98589' },
  { name: 'Blush', hex: '#e8c4bd' },
  { name: 'Coral', hex: '#e07a5f' },
  { name: 'Peach', hex: '#f0b59d' },
  { name: 'Mustard', hex: '#d4a017' },
  { name: 'Ochre', hex: '#c48f2a' },
  { name: 'Olive', hex: '#6b6b3a' },
  { name: 'Moss', hex: '#4f5d3a' },
  { name: 'Sage', hex: '#9caf88' },
  { name: 'Forest', hex: '#2f4a3a' },
  { name: 'Emerald', hex: '#1f6f54' },
  { name: 'Teal', hex: '#2a6f6f' },
  { name: 'Petrol', hex: '#284b63' },
  { name: 'Sky', hex: '#9cc3e0' },
  { name: 'Denim', hex: '#4a6fa5' },
  { name: 'Navy', hex: '#1f2a44' },
  { name: 'Ink', hex: '#1d1a17' },
  { name: 'Charcoal', hex: '#3a3a3c' },
  { name: 'Slate', hex: '#5c6670' },
  { name: 'Stone', hex: '#a9a196' },
  { name: 'Taupe', hex: '#8b7d6b' },
  { name: 'Cocoa', hex: '#5b4033' },
  { name: 'Espresso', hex: '#3b2a22' },
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#faf7f0' },
  { name: 'Butter', hex: '#f1e3a0' },
  { name: 'Lilac', hex: '#b9a7d0' },
  { name: 'Mint', hex: '#bfe3d0' },
]

const CATALOG = [
  {
    id: 'tees', name: 'T-Shirts', shape: 'tee',
    styles: ['Everyday Tee', 'Heavyweight Tee', 'Boxy Pocket Tee', 'Washed Cotton Tee', 'Long Sleeve Tee'],
    price: [22, 42], gsm: [160, 260],
    fits: ['Relaxed', 'Boxy', 'Regular', 'Longline'],
    fabrics: ['heavyweight cotton jersey', 'organic combed cotton', 'washed slub cotton', 'brushed cotton fleece'],
    details: ['Double-stitched hem', 'Chest patch pocket', 'Ribbed neckline', 'Drop shoulder seam'],
    care: 'Machine wash cold · Tumble dry low',
    blurb: 'A clean ribbed neckline and a soft hand feel. Pre-washed so it keeps its shape.',
  },
  {
    id: 'shirts', name: 'Shirts', shape: 'shirt',
    styles: ['Camp Collar Shirt', 'Oxford Button Shirt', 'Linen Resort Shirt', 'Flannel Overshirt'],
    price: [48, 92], gsm: [130, 210],
    fits: ['Regular', 'Relaxed', 'Tailored', 'Oversized'],
    fabrics: ['washed linen', 'oxford cotton', 'brushed flannel', 'cotton poplin'],
    details: ['Corozo buttons', 'Chest patch pocket', 'Curved hem', 'Double-stitched seams'],
    care: 'Machine wash cold · Warm iron',
    blurb: 'Cut with an easy drape and a soft collar. The seams are double-stitched.',
  },
  {
    id: 'hoodies', name: 'Hoodies', shape: 'hoodie',
    styles: ['Pullover Hoodie', 'Zip Hoodie', 'Cropped Hoodie', 'Heavy Fleece Hoodie'],
    price: [58, 98], gsm: [280, 420],
    fits: ['Relaxed', 'Regular', 'Oversized', 'Cropped'],
    fabrics: ['brushed loopback fleece', 'heavyweight cotton fleece', 'French terry cotton', 'organic cotton blend'],
    details: ['Kangaroo pocket', 'Flat drawcords', 'Ribbed cuffs and hem', 'Double-layer hood'],
    care: 'Machine wash cold · Dry flat',
    blurb: 'Brushed loops inside, smooth jersey outside. A warm layer that holds its shape.',
  },
  {
    id: 'knitwear', name: 'Knitwear', shape: 'sweater',
    styles: ['Crew Sweater', 'Fisherman Knit', 'Cardigan', 'Ribbed Mock Neck', 'Alpaca Crew'],
    price: [68, 128], gsm: [220, 380],
    fits: ['Regular', 'Relaxed', 'Boxy', 'Cropped'],
    fabrics: ['mid-gauge lambswool', 'alpaca wool blend', 'merino wool', 'cotton-cashmere blend'],
    details: ['Ribbed cuffs and hem', 'Saddle shoulder', 'Cable knit panels', 'Horn buttons'],
    care: 'Hand wash cold · Dry flat',
    blurb: 'Mid-gauge knit with a soft hand feel. It stays warm without the weight.',
  },
  {
    id: 'jackets', name: 'Jackets', shape: 'jacket',
    styles: ['Field Jacket', 'Trucker Jacket', 'Bomber Jacket', 'Quilted Liner Jacket', 'Harrington Jacket'],
    price: [110, 210], gsm: [240, 420],
    fits: ['Regular', 'Relaxed', 'Boxy', 'Tailored'],
    fabrics: ['waxed cotton', 'rigid denim', 'recycled nylon', 'cotton twill'],
    details: ['Reinforced elbows', 'Two-way front zip', 'Deep flap pockets', 'Corduroy collar'],
    care: 'Spot clean · Do not tumble dry',
    blurb: 'A hard-working layer with reinforced seams and deep pockets.',
  },
  {
    id: 'coats', name: 'Coats', shape: 'coat',
    styles: ['Wool Overcoat', 'Trench Coat', 'Peacoat', 'Parka', 'Wrap Coat'],
    price: [180, 340], gsm: [360, 620],
    fits: ['Tailored', 'Relaxed', 'Oversized', 'Longline'],
    fabrics: ['double-faced wool', 'wool-cashmere blend', 'water-repellent cotton', 'brushed herringbone wool'],
    details: ['Horn buttons', 'Full satin lining', 'Wide lapels', 'Storm flap'],
    care: 'Dry clean only',
    blurb: 'A long, structured shape with wide lapels and a full lining.',
  },
  {
    id: 'trousers', name: 'Trousers', shape: 'pants',
    styles: ['Pleated Trouser', 'Wide Leg Trouser', 'Cargo Pant', 'Tapered Chino', 'Relaxed Pant'],
    price: [62, 118], gsm: [210, 340],
    fits: ['Straight', 'Wide leg', 'Tapered', 'Relaxed'],
    fabrics: ['cotton twill', 'wool-blend suiting', 'washed canvas', 'cotton-linen blend'],
    details: ['Forward pleat', 'Belt loops', 'Slanted side pockets', 'Turned hem'],
    care: 'Machine wash cold · Warm iron',
    blurb: 'A clean waistband with a forward pleat. Cut to fall straight from the hip.',
  },
  {
    id: 'jeans', name: 'Jeans', shape: 'jeans',
    styles: ['Straight Jean', 'Slim Taper Jean', 'Wide Leg Jean', 'Carpenter Jean', 'High Rise Jean'],
    price: [72, 138], gsm: [280, 400],
    fits: ['Straight', 'Slim', 'Wide leg', 'High rise'],
    fabrics: ['rigid selvedge denim', 'stretch cotton denim', 'washed indigo denim', 'raw denim'],
    details: ['Contrast stitching', 'Five-pocket build', 'Button fly', 'Chain-stitched hem'],
    care: 'Machine wash cold · Inside out',
    blurb: 'Cotton denim with a touch of stretch. Built to soften with wear.',
  },
  {
    id: 'dresses', name: 'Dresses', shape: 'dress',
    styles: ['Slip Dress', 'Wrap Midi Dress', 'Shirt Dress', 'Knit Maxi Dress', 'Tiered Sundress'],
    price: [78, 158], gsm: [120, 300],
    fits: ['Fit and flare', 'Wrap', 'A-line', 'Column'],
    fabrics: ['washed satin', 'soft viscose', 'cotton voile', 'fine merino knit'],
    details: ['Side seam pockets', 'Gathered skirt', 'Hidden back zip', 'Tie waist'],
    care: 'Hand wash cold · Line dry',
    blurb: 'A fluid fit through the body with a skirt that moves as you walk.',
  },
  {
    id: 'skirts', name: 'Skirts', shape: 'skirt',
    styles: ['A-Line Midi Skirt', 'Pleated Skirt', 'Denim Mini Skirt', 'Wrap Skirt', 'Bias Satin Skirt'],
    price: [52, 96], gsm: [140, 300],
    fits: ['A-line', 'Pleated', 'Wrap', 'Bias cut'],
    fabrics: ['washed satin', 'denim twill', 'wool blend flannel', 'cotton poplin'],
    details: ['Hidden side zip', 'Panel seams', 'Fixed waistband', 'Hand-rolled hem'],
    care: 'Hand wash cold · Line dry',
    blurb: 'A fixed waistband and panel seams that give the skirt a soft, even volume.',
  },
  {
    id: 'shorts', name: 'Shorts', shape: 'shorts',
    styles: ['Tailored Shorts', 'Denim Shorts', 'Drawstring Shorts', 'Chino Shorts'],
    price: [38, 68], gsm: [160, 280],
    fits: ['Regular', 'Relaxed', 'Tailored'],
    fabrics: ['cotton twill', 'washed denim', 'linen-cotton blend', 'French terry'],
    details: ['Slanted side pockets', 'Turned hem', 'Elastic drawcord waist', 'Belt loops'],
    care: 'Machine wash cold · Tumble dry low',
    blurb: 'An easy summer cut with a comfortable rise and a neat turned hem.',
  },
]

export const CATEGORIES = CATALOG.map(({ id, name, shape }) => ({ id, name, shape }))

const WORDS_A = [
  'Alder', 'Amber', 'Arden', 'Aspen', 'Birch', 'Bramble', 'Briar', 'Brook',
  'Calder', 'Cedar', 'Cinder', 'Clover', 'Cove', 'Cypress', 'Dune', 'Ember',
  'Fable', 'Fen', 'Fern', 'Flint', 'Gale', 'Glen', 'Grove', 'Harbor',
  'Hazel', 'Heath', 'Hollow', 'Iris', 'Ivy', 'Juniper', 'Kestrel', 'Lark',
  'Linden', 'Lumen', 'Maple', 'Meadow', 'Nimbus', 'Oak', 'Opal', 'Orchard',
]

const WORDS_B = [
  'Ridge', 'Vale', 'Field', 'Trail', 'Coast', 'Park', 'Lane', 'Moor',
  'Crest', 'Bay', 'Marsh', 'Knoll', 'Reach', 'Rill', 'Shore', 'Spur',
  'Stead', 'Strand', 'Thicket', 'Tide', 'Weir', 'Wharf', 'Wick', 'Wood', 'Yard',
]

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function strHash(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

function generate() {
  const rng = mulberry32(20261215)
  const out = []
  const styleCount = new Map()

  for (let i = 0; i < 10000; i++) {
    const cat = CATALOG[Math.floor(rng() * CATALOG.length)]
    const style = cat.styles[Math.floor(rng() * cat.styles.length)]
    const color = COLORS[Math.floor(rng() * COLORS.length)]
    const price = Math.round(cat.price[0] + rng() * (cat.price[1] - cat.price[0]))
    let sizes = SIZES.filter(() => rng() > 0.14)
    if (sizes.length < 4) sizes = ['S', 'M', 'L', 'XL']
    const rating = Math.min(5, Math.round((3.5 + rng() * 1.5) * 10) / 10)
    const reviews = 3 + Math.floor(Math.pow(rng(), 2.2) * 900)
    const compareAt = rng() < 0.32 ? Math.round(price * (1.2 + rng() * 0.3)) : null
    const score = rating * Math.log10(reviews + 10) * (0.7 + rng() * 0.6)
    const fit = cat.fits[Math.floor(rng() * cat.fits.length)]
    const fabric = cat.fabrics[Math.floor(rng() * cat.fabrics.length)]
    const detail = cat.details[Math.floor(rng() * cat.details.length)]
    const version = 1 + Math.floor(rng() * 9)
    const gsm = Math.round(cat.gsm[0] + rng() * (cat.gsm[1] - cat.gsm[0]))
    const added = Math.floor(rng() * 10000)
    const stock = 4 + Math.floor(rng() * 36)

    // One unique model name per style: the pair index walks a shuffled
    // sequence (step 137 is coprime with 1000), so no two pieces of the
    // same style share a name.
    const styleKey = `${cat.id}:${style}`
    const k = styleCount.get(styleKey) || 0
    styleCount.set(styleKey, k + 1)
    const pair = (k * 137 + (strHash(style) % 1000)) % 1000
    const model = `${WORDS_A[Math.floor(pair / 25)]} ${WORDS_B[pair % 25]}`
    const name = `${model} ${style}`
    const sku = `NL-${cat.id.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(5, '0')}`

    const specs = [
      ['Fabric', `${fabric} · ${gsm} gsm`],
      ['Fit', fit],
      ['Detail', detail],
      ['Version', `V${version} of 9`],
      ['Care', cat.care],
      ['SKU', sku],
    ]

    out.push({
      name,
      model,
      style,
      category: cat.id,
      categoryName: cat.name,
      shape: cat.shape,
      color,
      sizes,
      price,
      compareAt,
      rating,
      reviews,
      score,
      added,
      stock,
      fit,
      fabric,
      detail,
      version,
      gsm,
      care: cat.care,
      sku,
      specs,
      search: `${name} ${style} ${color.name} ${cat.name} ${fabric} ${fit} ${model} v${version} ${detail}`.toLowerCase(),
      blurb: `${style} in ${fabric}, cut with a ${fit.toLowerCase()} silhouette. ${cat.blurb}`,
    })
  }

  // Featured order first, then fix ids so PRODUCTS[id - 1] is always correct.
  out.sort((a, b) => b.score - a.score)
  return out.map((p, i) => ({ ...p, id: i + 1, isNew: p.added < 240 }))
}

export const PRODUCTS = generate()
