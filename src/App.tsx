import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Hero } from './Hero'
import { profiles } from './Profiles'
import { AttentionMatrix, EmbeddingDiagram } from './Visuals'
import {
  achievements, certifications, community, experience, leadership, links, publications, scholarStats, skillGroups,
} from './data'

const nav = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Research', '#research'],
  ['Contact', '#contact'],
]

const ext = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})

// The bar takes the tone of whichever section sits under it, as on composio.dev.
function useToneUnderNav() {
  const [light, setLight] = useState(false)
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const el = document.elementFromPoint(window.innerWidth / 2, 72)
      setLight(!!el?.closest('[data-tone="light"]'))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return light
}

function Nav() {
  const [open, setOpen] = useState(false)
  const light = useToneUnderNav()
  return (
    <header className={`sticky top-0 z-50 border-b border-hairline-soft bg-canvas/95 transition-colors duration-300 ${light ? 'tone-light' : ''}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-2xl font-semibold tracking-[-0.03em] text-ink" onClick={() => setOpen(false)}>
          Aryan Karande
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-medium text-body transition-colors hover:text-ink">
              {l}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-ink hover:bg-card md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-hairline-soft bg-canvas px-4 pb-4 md:hidden">
          {nav.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-hairline-soft py-3.5 text-base text-ink last:border-0">
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Section({
  id, title, aside, tone = 'light', children,
}: { id: string; title: string; aside?: ReactNode; tone?: 'light' | 'dark'; children: ReactNode }) {
  return (
    <section id={id} data-tone={tone} className={`bg-canvas ${tone === 'light' ? 'tone-light' : ''}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="border-t border-hairline py-20 sm:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-12">
            <h2 className="display-lg">{title}</h2>
            {aside}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

// Measured figures from the résumé (25%, 40% …) set in the ink colour.
function Metric({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\d+%)/).map((p, i) =>
        /\d+%/.test(p) ? <span key={i} className="tnum font-medium text-ink">{p}</span> : p,
      )}
    </>
  )
}

function About() {
  const facts = [
    ['Now', 'AI Engineer, pi-labs.ai'],
    ['Based', 'Pune, India'],
    ['Degree', 'B.Tech in Information Technology, VIT Pune'],
    ['Next', 'MS in Computer Science, deep learning'],
    ['Languages', 'English, Marathi, Hindi'],
  ]
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div className="max-w-[640px] space-y-5 text-lg leading-[1.7] text-body">
          <p>
            I work where model research meets deployment: speech recognition pipelines measured in WER and DER,
            multimodal embeddings aligned with contrastive learning, and face-analytics systems that catch deepfakes
            during video KYC.
          </p>
          <p>
            At pi-labs.ai I moved from intern to AI Engineer, building deepfake-prevention and speaker-recognition
            modules and now scaling Triton inference for speech workloads. Before that I worked on vector search and
            RAG pipelines on AWS at avivo.ai.
          </p>
          <p>
            Alongside industry work I co-authored a Markovian Transformer that brings learned transition priors into
            attention, and a framework that unifies text, image, audio and video retrieval.
          </p>
        </div>
        <dl className="self-start border-t border-hairline">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[100px_1fr] gap-4 border-b border-hairline py-3.5">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="text-sm text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((e) => (
          <li key={e.role + e.period} className="grid gap-4 border-t border-hairline py-10 first:border-0 first:pt-0 md:grid-cols-[240px_1fr] md:gap-12">
            <div className="flex items-start gap-4 md:block">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-hairline bg-white">
                <img src={e.logo} alt={`${e.org} logo`} width={28} height={28} className="size-7 object-contain" loading="lazy" />
              </span>
              <div className="md:mt-4">
                <p className="tnum text-sm text-muted">{e.period}</p>
                <p className="mt-1 text-sm text-muted">{e.place}</p>
              </div>
            </div>
            <div>
              <h3 className="display-sm">
                {e.role} <span className="text-muted">· {e.org}</span>
              </h3>
              <p className="mt-1.5 text-sm text-muted">{e.focus}</p>
              <ul className="mt-5 max-w-[720px] list-disc space-y-2.5 pl-5 text-base leading-relaxed text-body marker:text-muted-soft">
                {e.points.map((p) => (
                  <li key={p}>
                    <Metric text={p} />
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <div key={g.name}>
            <h3 className="text-base font-semibold">{g.name}</h3>
            <ul className="mt-3">
              {g.items.map(([name, yrs]) => (
                <li key={name} className="flex justify-between gap-4 border-b border-hairline py-2.5 text-sm">
                  <span className="text-ink">{name}</span>
                  <span className="tnum shrink-0 text-muted">{yrs} {yrs === 1 ? 'yr' : 'yrs'}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Projects() {
  const items = [
    {
      title: 'Markovian Transformers',
      period: 'Jun 2025 — Nov 2025',
      meta: 'Team of 5 · Co-author',
      body: 'A transformer that integrates learned Markov transition priors directly into the attention logits, giving interpretable, linear-memory sequence modelling with strong long-context performance. Presented at IEEE AIQSA-25, Nagpur, December 2025.',
      visual: <AttentionMatrix />,
    },
    {
      title: 'Unified Multimodal Knowledge Integration Framework',
      period: 'Jan 2025 — May 2025',
      meta: 'Team of 5 · Co-author',
      body: 'Aligns text, image, audio and video embeddings through contrastive learning for cross-modal retrieval, backed by a secure, scalable graph-based retrieval system for distributed environments. Achieved a 15% improvement in MAP and NDCG over LLaVA and ImageBind.',
      visual: <EmbeddingDiagram />,
    },
  ]
  return (
    <Section id="projects" title="Projects" tone="dark">
      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((p) => (
          <article key={p.title} className="flex flex-col rounded-2xl border border-hairline bg-card p-6 sm:p-8">
            <div className="rounded-xl bg-canvas-deep p-5 sm:p-7">{p.visual}</div>
            <p className="tnum mt-8 text-sm text-muted">{p.period} · {p.meta}</p>
            <h3 className="mt-2 display-sm">{p.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-body">
              <Metric text={p.body} />
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Research() {
  return (
    <Section
      id="research"
      title="Publications"
      aside={
        <p className="text-sm text-muted">
          {scholarStats.citations} citations · h-index {scholarStats.hIndex} ·{' '}
          <a href={links.scholar} {...ext(links.scholar)} className="text-link">Google Scholar</a> ·{' '}
          <a href={links.orcid} {...ext(links.orcid)} className="text-link">ORCID</a>
        </p>
      }
    >
      <ol>
        {publications.map((p) => (
          <li key={p.title} className="grid gap-1 border-t border-hairline py-6 first:border-0 first:pt-0 sm:grid-cols-[80px_1fr] sm:gap-8">
            <span className="tnum text-sm text-muted sm:pt-0.5">{p.date}</span>
            <div className="max-w-[820px]">
              <h3 className="text-lg font-medium leading-snug tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                {p.authors.split('A Karande').map((s, i, arr) => (
                  <span key={i}>
                    {s}
                    {i < arr.length - 1 && <strong className="whitespace-nowrap font-semibold text-ink">A Karande</strong>}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-sm text-muted">
                <i>{p.venue}</i>
                {p.note && <> · {p.note}</>}
                {p.cited ? <> · cited by {p.cited}</> : null}
                {p.doi && (
                  <>
                    {' · '}
                    <a href={`https://doi.org/${p.doi}`} {...ext('https://')} className="text-link" aria-label={`DOI for ${p.title}`}>
                      DOI
                    </a>
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-12">
        <p className="tnum text-sm text-muted">Dec 2021 — May 2025</p>
        <div>
          <h3 className="display-sm">Bachelor of Technology in Information Technology</h3>
          <p className="mt-1.5 text-base text-ink">Vishwakarma Institute of Technology, Pune</p>
          <p className="mt-4 max-w-[680px] text-base leading-relaxed text-body">
            Ranked among the top 10 students in the department, published five research papers during the degree, and
            led the department to victory in Vishwakarandak.
          </p>
        </div>
      </div>
    </Section>
  )
}

function Credentials() {
  return (
    <Section id="certifications" title="Certifications & achievements">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ul>
          {certifications.map((c) => (
            <li key={c.name} className="border-b border-hairline first:border-t">
              <a href={c.url} {...ext(c.url)} className="group flex items-baseline justify-between gap-4 py-4">
                <span className="min-w-0">
                  <span className="text-base text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink">
                    {c.name}
                  </span>
                  <ArrowUpRight size={13} aria-hidden className="ml-1 inline text-muted" />
                  <span className="block text-sm text-muted">{c.issuer}</span>
                </span>
                <span className="tnum shrink-0 text-sm text-muted">{c.date}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul>
          {achievements.map((a) => (
            <li key={a.what} className="flex items-baseline justify-between gap-4 border-b border-hairline py-4 first:border-t">
              <span className="min-w-0">
                <span className="block text-base text-ink">{a.what}</span>
                <span className="block text-sm text-muted">{a.where}</span>
              </span>
              {a.when && <span className="tnum shrink-0 text-sm text-muted">{a.when}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Leadership() {
  return (
    <Section id="leadership" title="Leadership & community">
      <ol>
        {[...leadership, { role: community.role, org: community.place, period: community.period, detail: community.detail }].map((l) => (
          <li key={l.role + l.org} className="grid gap-2 border-t border-hairline py-6 first:border-0 first:pt-0 md:grid-cols-[240px_1fr] md:gap-12">
            <p className="tnum text-sm text-muted">{l.period}</p>
            <div className="max-w-[720px]">
              <h3 className="text-lg font-semibold">
                {l.role} <span className="font-normal text-muted">· {l.org}</span>
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-body">{l.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Contact() {
  return (
    <section id="contact" data-tone="dark" className="bg-canvas">
      <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 sm:py-28">
        <h2 className="display-lg">Contact</h2>
        <p className="mt-4 max-w-[560px] text-lg leading-relaxed text-body">
          The best way to reach me is email.
        </p>
        <a href={links.email} className="mt-6 inline-block text-[clamp(1.5rem,4vw,2rem)] font-medium tracking-[-0.03em] text-ink underline decoration-hairline-strong underline-offset-[6px] transition-colors hover:decoration-ink">
          {links.emailText}
        </a>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-hairline pt-8">
          {profiles.slice(1).map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} {...ext(href)} className="group inline-flex items-center gap-2 text-sm font-medium text-body transition-colors hover:text-ink">
                <Icon size={16} /> {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-sm text-muted-soft">© 2026 Aryan Karande</p>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Research />
        <Education />
        <Credentials />
        <Leadership />
        <Contact />
      </main>
    </>
  )
}
