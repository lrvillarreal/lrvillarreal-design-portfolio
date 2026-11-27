export function Wave({text, delay}: {text: string; delay: number}) {
  return <span className="wave-mask" aria-hidden="true">{Array.from(text, (ch, i) => <span className="wave-glyph" data-copy={ch} key={i} style={{animationDelay: `${delay + i * .018}s`}}>{ch}</span>)}</span>;
}
