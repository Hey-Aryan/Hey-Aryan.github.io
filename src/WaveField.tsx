import { useEffect, useRef } from 'react'

// A speech waveform drawn as a dot matrix: syllable-like bursts drift across the grid and
// light the dots that fall inside the envelope. Canvas 2D, paused offscreen, still under reduced motion.

// [start offset, width, amplitude] of each burst
const BURSTS = [
  [0.0, 0.16, 1],
  [0.38, 0.1, 0.75],
  [0.7, 0.2, 0.95],
  [1.05, 0.09, 0.6],
]

export function WaveField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let running = false

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const gap = w < 500 ? 12 : 14
      const cols = Math.floor(w / gap)
      const rows = Math.floor(h / gap)
      const ox = (w - (cols - 1) * gap) / 2
      const oy = (h - (rows - 1) * gap) / 2
      for (let i = 0; i < cols; i++) {
        const x = i / (cols - 1)
        let env = 0
        for (const [s, bw, a] of BURSTS) {
          const c = ((s + t * 0.055) % 1.4) - 0.2
          env += a * Math.exp(-((x - c) ** 2) / (bw * bw))
        }
        // fine modulation reads as pitch inside each syllable
        env = Math.min(1, env) * (0.5 + 0.5 * Math.abs(Math.sin(x * 26 + t * 2.4)))
        for (let j = 0; j < rows; j++) {
          const y = j / (rows - 1)
          // fades to zero on every edge so the field dissolves into the canvas
          const fall = (Math.sin(Math.PI * x) * Math.sin(Math.PI * y)) ** 0.7
          if (fall <= 0) continue
          const inside = env - Math.abs(y - 0.5) * 2
          ctx.beginPath()
          if (inside > 0) {
            const k = Math.min(1, inside * 3.5)
            ctx.fillStyle = `rgba(${110 + 145 * k}, ${118 + 137 * k}, 255, ${(0.5 + 0.5 * k) * fall})`
            ctx.arc(ox + i * gap, oy + j * gap, 1.7 + k * 1.5, 0, Math.PI * 2)
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${0.13 * fall})`
            ctx.arc(ox + i * gap, oy + j * gap, 1.2, 0, Math.PI * 2)
          }
          ctx.fill()
        }
      }
    }

    const loop = (ms: number) => {
      draw(ms / 1000)
      if (running) raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    resize()
    draw(4)
    const ro = new ResizeObserver(() => {
      resize()
      if (!running) draw(4)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden />
}
