// Each product image is a small vector garment. The fill colour comes from
// the product colour, so 10,000 products get 10,000 distinct pictures with
// zero image files.

function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16)
  let r = n >> 16
  let g = (n >> 8) & 255
  let b = n & 255
  if (p < 0) {
    r *= 1 + p
    g *= 1 + p
    b *= 1 + p
  } else {
    r += (255 - r) * p
    g += (255 - g) * p
    b += (255 - b) * p
  }
  const c = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

const SHAPES = {
  tee: {
    main: 'M72 42 L46 54 L24 88 L46 102 L60 84 L60 192 L140 192 L140 84 L154 102 L176 88 L154 54 L128 42 C122 58 78 58 72 42 Z',
    lines: ['M72 42 C78 58 122 58 128 42', 'M60 184 L140 184'],
  },
  shirt: {
    main: 'M74 40 L50 50 L30 74 L26 154 L44 158 L56 84 L56 194 L144 194 L144 84 L156 158 L174 154 L170 74 L150 50 L126 40 L100 62 Z',
    dark: ['M74 40 L100 62 L84 74 L66 52 Z', 'M126 40 L100 62 L116 74 L134 52 Z'],
    lines: ['M100 62 L100 194', 'M27 148 L45 152', 'M155 152 L173 148'],
    buttons: [[100, 86], [100, 106], [100, 126], [100, 146], [100, 166]],
  },
  hoodie: {
    main: 'M70 48 L44 60 L22 96 L44 110 L60 88 L60 192 L140 192 L140 88 L156 110 L178 96 L156 60 L130 48 C122 66 78 66 70 48 Z',
    dark: ['M70 46 C70 16 130 16 130 46 L128 62 L72 62 Z', 'M72 154 L128 154 L136 184 L64 184 Z'],
    lines: ['M92 62 L90 92', 'M108 62 L110 92', 'M60 184 L140 184'],
    buttons: [[90, 94], [110, 94]],
  },
  sweater: {
    main: 'M72 42 L48 52 L28 78 L24 152 L42 156 L56 86 L56 190 L144 190 L144 86 L158 156 L176 152 L172 78 L152 52 L128 42 C120 60 80 60 72 42 Z',
    lines: ['M72 42 C80 60 120 60 128 42', 'M56 180 L144 180', 'M26 144 L44 148', 'M156 148 L174 144'],
  },
  jacket: {
    main: 'M72 42 L48 52 L28 78 L24 156 L44 160 L56 86 L56 194 L144 194 L144 86 L156 160 L176 156 L172 78 L152 52 L128 42 L100 58 Z',
    dark: ['M72 42 L100 58 L84 72 L64 50 Z', 'M128 42 L100 58 L116 72 L136 50 Z'],
    lines: ['M70 150 L84 150', 'M116 150 L130 150', 'M27 150 L45 154', 'M155 154 L173 150'],
    dash: ['M100 58 L100 194'],
  },
  coat: {
    main: 'M72 40 L46 52 L26 82 L22 170 L42 174 L56 90 L56 208 L144 208 L144 90 L158 174 L178 170 L174 82 L154 52 L128 40 L100 78 Z',
    dark: ['M72 40 L100 78 L84 96 L62 56 Z', 'M128 40 L100 78 L116 96 L138 56 Z'],
    lines: ['M68 160 L86 160', 'M114 160 L132 160', 'M56 200 L144 200'],
    dash: ['M100 78 L100 208'],
    buttons: [[88, 104], [112, 104], [88, 128], [112, 128], [88, 152], [112, 152]],
  },
  pants: {
    main: 'M58 52 L62 198 L92 198 L100 112 L108 198 L138 198 L142 52 Z',
    dark: ['M56 40 L144 40 L142 56 L58 56 Z'],
    lines: ['M100 56 L100 104', 'M66 56 C66 72 76 80 84 80', 'M134 56 C134 72 124 80 116 80', 'M62 190 L92 190', 'M108 190 L138 190'],
    buttons: [[100, 48]],
  },
  jeans: {
    main: 'M58 52 L62 198 L92 198 L100 112 L108 198 L138 198 L142 52 Z',
    dark: ['M56 40 L144 40 L142 56 L58 56 Z'],
    lines: ['M100 56 L100 104', 'M66 56 C66 72 76 80 84 80', 'M134 56 C134 72 124 80 116 80', 'M62 190 L92 190', 'M108 190 L138 190'],
    dash: ['M70 60 L72 194', 'M130 60 L128 194', 'M100 112 L100 192'],
    buttons: [[100, 48]],
  },
  shorts: {
    main: 'M58 54 L60 144 L92 144 L100 110 L108 144 L140 144 L142 54 Z',
    dark: ['M56 42 L144 42 L142 58 L58 58 Z'],
    lines: ['M100 58 L100 104', 'M62 136 L92 136', 'M108 136 L138 136'],
    buttons: [[100, 50]],
  },
  dress: {
    main: 'M74 40 L52 52 L36 80 L50 92 L62 76 L64 104 C64 128 46 168 34 200 L166 200 C154 168 136 128 136 104 L138 76 L150 92 L164 80 L148 52 L126 40 C118 58 82 58 74 40 Z',
    lines: ['M64 104 C82 112 118 112 136 104', 'M88 112 C86 150 80 176 74 196', 'M112 112 C114 150 120 176 126 196', 'M100 114 L100 196'],
  },
  skirt: {
    main: 'M62 62 L44 192 L156 192 L138 62 Z',
    dark: ['M60 48 L140 48 L138 64 L62 64 Z'],
    lines: ['M78 64 L68 190', 'M100 64 L100 190', 'M122 64 L132 190'],
  },
}

export default function Garment({ shape, hex, className = '', style }) {
  const S = SHAPES[shape] || SHAPES.tee
  const dark = shade(hex, -0.26)
  const stroke = shade(hex, -0.45)
  return (
    <svg viewBox="0 0 200 220" className={`garment ${className}`} style={style} aria-hidden="true">
      <path d={S.main} fill={hex} />
      <path d={S.main} fill="url(#g-sheen)" />
      {S.dark && S.dark.map((d, i) => <path key={`d${i}`} d={d} fill={dark} />)}
      {S.lines && S.lines.map((d, i) => (
        <path key={`l${i}`} d={d} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      ))}
      {S.dash && S.dash.map((d, i) => (
        <path key={`s${i}`} d={d} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 5" opacity="0.55" />
      ))}
      {S.buttons && S.buttons.map(([x, y], i) => (
        <circle key={`b${i}`} cx={x} cy={y} r="2.8" fill={dark} opacity="0.8" />
      ))}
    </svg>
  )
}
