// Illustrative diagrams for the two featured projects. Not measured data.

const N = 14

// Attention weights = content term (deterministic pseudo-noise) + Markov band prior.
function weight(i: number, j: number) {
  if (j > i) return 0 // causal mask
  const d = i - j
  const prior = Math.exp(-d * 0.9)
  const content = ((Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1 + 1) % 1
  return Math.min(1, prior * 0.85 + content * content * 0.35)
}

export function AttentionMatrix() {
  const cell = 18
  const gap = 3
  const size = N * (cell + gap) - gap
  return (
    <figure className="w-full">
      <svg viewBox={`-28 -28 ${size + 36} ${size + 36}`} className="w-full" role="img" aria-label="Illustrative causal attention matrix where weight concentrates along the diagonal band contributed by a learned Markov transition prior.">
        <text x={size / 2} y={-12} textAnchor="middle" className="fill-muted-soft font-mono" fontSize="10">keys →</text>
        <text x={-12} y={size / 2} textAnchor="middle" className="fill-muted-soft font-mono" fontSize="10" transform={`rotate(-90 -12 ${size / 2})`}>queries →</text>
        {Array.from({ length: N }, (_, i) =>
          Array.from({ length: N }, (_, j) => {
            const w = weight(i, j)
            return (
              <rect
                key={`${i}-${j}`}
                x={j * (cell + gap)}
                y={i * (cell + gap)}
                width={cell}
                height={cell}
                rx={3}
                fill={w === 0 ? '#2a2722' : `rgb(${92 + w * 92} ${98 + w * 92} ${214 + w * 26} / ${0.14 + w * 0.8})`}
              />
            )
          }),
        )}
      </svg>
      <figcaption className="mt-3 font-mono text-xs text-muted-soft">
        Illustrative: causal attention with a Markov transition prior added to the logits.
      </figcaption>
    </figure>
  )
}

const modalities = ['Text', 'Image', 'Audio', 'Video']

// Fixed cluster points inside the shared embedding space.
const pts = [
  [262, 96], [276, 108], [254, 114], [290, 122], [270, 128],
  [300, 160], [316, 150], [306, 176], [322, 170],
  [246, 178], [262, 190], [238, 196], [256, 206],
]

export function EmbeddingDiagram() {
  return (
    <figure className="w-full">
      <svg viewBox="0 0 400 290" className="w-full" role="img" aria-label="Diagram: text, image, audio and video encoders project into one shared embedding space, aligned with a contrastive objective, feeding a graph-based retrieval index.">
        <defs>
          <radialGradient id="space" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5a62e6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3d46d6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {modalities.map((m, k) => {
          const y = 38 + k * 62
          return (
            <g key={m}>
              <rect x={8} y={y - 17} width={92} height={34} rx={8} fill="#2d2a25" stroke="#3d3832" />
              <text x={54} y={y + 4} textAnchor="middle" fontSize="12" className="fill-ink font-sans">{m}</text>
              <path d={`M100 ${y} C 160 ${y}, 170 150, 214 150`} fill="none" stroke="#3d3832" strokeWidth="1.5" />
              <circle cx={100} cy={y} r={2.5} fill="#a9aef3" />
            </g>
          )
        })}
        <circle cx={280} cy={150} r={96} fill="url(#space)" />
        <circle cx={280} cy={150} r={78} fill="none" stroke="#3d3832" strokeDasharray="3 5" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.2} fill={i < 5 ? '#a9aef3' : i < 9 ? '#86c5d4' : '#ede7de'} opacity={0.9} />
        ))}
        <text x={280} y={262} textAnchor="middle" fontSize="11" className="fill-muted font-mono">shared embedding space</text>
      </svg>
      <figcaption className="mt-3 font-mono text-xs text-muted-soft">
        Illustrative: four encoders aligned contrastively into one space for cross-modal retrieval.
      </figcaption>
    </figure>
  )
}
