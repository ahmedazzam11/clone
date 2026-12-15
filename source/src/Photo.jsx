// 3D framed photo. `move` makes it react to scroll.
export default function Photo({ p, move, className = "" }) {
  const crop = move ? undefined : { objectPosition: `${p.ox ?? 50}% ${p.oy ?? 50}%`, transform: `scale(${p.z ?? 1})` };
  return (
    <div className={`frame ${move ? "move " : ""}${className}`} style={{ "--c": p.color, "--d": `${-((p.id ?? 0) % 9)}s` }} data-p={move ? "" : undefined}>
      <img src={`${p.image}?fm=jpg&q=70&w=700&auto=format&fit=crop`} alt={p.name} loading="lazy" style={crop} onError={(e) => e.currentTarget.remove()} />
    </div>
  );
}
