// A quiet map of the work: three research areas, each tied to topics from the résumé.
// Hubs breathe and the links between areas drift; both stop under reduced motion.

type Node = [x: number, y: number, label: string, anchor: 'start' | 'end']

const hubs = [
  {
    x: 150, y: 112, label: 'Speech',
    nodes: [
      [52, 40, 'ASR pipelines', 'start'],
      [40, 176, 'Speaker recognition', 'start'],
      [236, 44, 'Triton inference', 'start'],
      [248, 172, 'NVIDIA NeMo', 'start'],
    ] as Node[],
  },
  {
    x: 420, y: 152, label: 'Vision',
    nodes: [
      [478, 58, 'Deepfake detection', 'end'],
      [540, 112, 'Diffusion video', 'end'],
      [520, 238, 'Face analytics', 'end'],
      [372, 248, 'Faster R-CNN', 'end'],
    ] as Node[],
  },
  {
    x: 270, y: 332, label: 'Multimodal & retrieval',
    nodes: [
      [92, 300, 'Contrastive learning', 'start'],
      [112, 424, 'Cross-modal retrieval', 'start'],
      [446, 424, 'RAG pipelines', 'end'],
      [476, 336, 'Markovian attention', 'end'],
    ] as Node[],
  },
]

export function ResearchMap({ className = '' }: { className?: string }) {
  const [a, b, c] = hubs
  return (
    <svg viewBox="0 0 560 470" className={className} role="img" aria-label="Map of research areas: speech, vision, and multimodal retrieval, with the topics Aryan has worked on in each.">
      {/* links between areas */}
      {[[a, b], [b, c], [c, a]].map(([p, q], i) => (
        <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className="map-flow stroke-link" strokeOpacity={0.45} strokeWidth={1.2} />
      ))}
      {hubs.map((h) => (
        <g key={h.label}>
          {h.nodes.map(([x, y, label, anchor]) => (
            <g key={label}>
              <line x1={h.x} y1={h.y} x2={x} y2={y} className="stroke-hairline-strong" strokeWidth={1} />
              <circle cx={x} cy={y} r={3.5} className="fill-muted" />
              <text
                x={anchor === 'start' ? x + 10 : x - 10}
                y={y + 4.5}
                textAnchor={anchor}
                fontSize="13"
                className="fill-body"
              >
                {label}
              </text>
            </g>
          ))}
          <circle cx={h.x} cy={h.y} r={20} className="map-breathe fill-primary" fillOpacity={0.18} />
          <circle cx={h.x} cy={h.y} r={7} className="fill-link" />
          <text x={h.x} y={h.y + 38} textAnchor="middle" fontSize="15" fontWeight={600} className="fill-ink">
            {h.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
