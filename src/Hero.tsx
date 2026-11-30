import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { links, scholarStats } from './data'
import { ScholarIcon } from './Icons'

type Tok = [string, string?] // text, tailwind color class
type Line = Tok[]

const W = 'text-ink'
const M = 'text-muted-soft'
const B = 'text-link'
const G = 'text-success'
const C = 'text-cyan'

const panes: { file: string; tag?: string; mobile?: boolean; lines: Line[] }[] = [
  {
    file: 'whoami',
    lines: [
      [['$ ', M], ['whoami', W]],
      [['aryan karande', W]],
      [],
      [['role    ', M], ['AI Engineer @ pi-labs.ai']],
      [['based   ', M], ['Pune, India']],
      [['focus   ', M], ['speech · vision · multimodal']],
      [['next    ', M], ['● ', G], ['MS CS, deep learning']],
    ],
  },
  {
    file: 'markov_attention.py',
    tag: 'sketch',
    lines: [
      [['# learned transition prior on attention', M]],
      [['scores', W], [' = q @ k.T / ', ''], ['sqrt', B], ['(d)']],
      [['scores', W], [' += ', ''], ['log', B], ['(P_markov)']],
      [['attn', W], ['   = ', ''], ['softmax', B], ['(scores)']],
      [],
      [['# interpretable, linear memory,', M]],
      [['# strong at long context', M]],
    ],
  },
  {
    file: 'scholar --stats',
    lines: [
      [['$ ', M], ['scholar', W], [' --stats', C]],
      [],
      [['citations   ', M], [String(scholarStats.citations), W]],
      [['h-index     ', M], [String(scholarStats.hIndex), W]],
      [['papers      ', M], [String(scholarStats.papers), W]],
      [['venues      ', M], ['IEEE · Springer · EAI · GIJET']],
    ],
  },
  {
    file: 'impact.log',
    mobile: true,
    lines: [
      [['[kyc]     ', C], ['deepfake modules']],
      [['          ', ''], ['+25%', G], [' verification accuracy']],
      [['[search]  ', C], ['embedding retrieval']],
      [['          ', ''], ['−40%', G], [' similarity search time']],
      [['[speaker] ', C], ['AST fine-tuning']],
      [['          ', ''], ['+15%', G], [' recognition']],
      [['[rag]     ', C], ['+20%', G], [' retrieval accuracy']],
    ],
  },
]

export function Hero() {
  const reduce = useReducedMotion()
  let n = 0 // global line counter: the panes type in one after another
  // On phones only the impact pane shows, so the hidden panes must not delay it.
  const phone = typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches

  return (
    <LazyMotion features={domAnimation} strict>
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24">
        <div className="max-w-[1080px]">
          <h1 className="display-mega">
            I build models that listen, see, and tell real from fake.
          </h1>
          <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-body">
            AI Engineer at pi-labs.ai working on speech recognition, multimodal representation
            learning, deepfake forensics and the inference systems that serve them. Seven
            publications so far; next, an MS in Computer Science specialising in deep learning.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="#research">
              Read the research
            </a>
            <a className="btn btn-secondary" href={links.email}>
              <Mail size={16} aria-hidden /> Email me
            </a>
            <a className="btn btn-outline" href={links.scholar} target="_blank" rel="noreferrer">
              <ScholarIcon /> Google Scholar <ArrowUpRight size={14} aria-hidden className="text-muted" />
            </a>
          </div>
        </div>

        <div className="relative mt-16 sm:mt-20">
          <div className="spotlight -inset-x-[10%] -top-1/3 bottom-[-20%]" aria-hidden />
          <div
            className="relative grid gap-3 rounded-2xl border border-hairline bg-canvas-deep p-3 sm:grid-cols-2 sm:gap-4 sm:p-6 lg:p-8"
            role="img"
            aria-label="Four terminal panes summarising Aryan's profile, the Markovian Transformer idea, Google Scholar statistics and measured impact from industry work."
          >
            {panes.map((p) => (
              <div
                key={p.file}
                className={`${p.mobile ? 'block' : 'hidden sm:block'} min-w-0 rounded-xl border border-hairline-soft bg-card`}
              >
                <div className="flex items-center gap-2 border-b border-hairline-soft px-4 py-2.5">
                  <span className="flex gap-1.5" aria-hidden>
                    <i className="size-2.5 rounded-full bg-hairline-strong" />
                    <i className="size-2.5 rounded-full bg-hairline-strong" />
                    <i className="size-2.5 rounded-full bg-hairline-strong" />
                  </span>
                  <span className="ml-2 truncate font-mono text-xs text-muted">{p.file}</span>
                  {p.tag && (
                    <span className="ml-auto rounded-full bg-card-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
                      {p.tag}
                    </span>
                  )}
                </div>
                <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.7] text-body sm:px-5 sm:py-5">
                  {p.lines.map((line, i) => {
                    const delay = phone && !p.mobile ? 0 : 0.35 + n++ * 0.07
                    return (
                      <m.span
                        key={i}
                        className="block min-h-[1.7em] whitespace-pre"
                        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
                        animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                        transition={{ delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {line.map(([t, c], j) => (
                          <span key={j} className={c}>
                            {t}
                          </span>
                        ))}
                      </m.span>
                    )
                  })}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </LazyMotion>
  )
}
