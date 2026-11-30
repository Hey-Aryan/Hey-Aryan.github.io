import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { Hero } from './Hero'
import { AttentionMatrix, EmbeddingDiagram } from './Visuals'
import { GithubIcon, LinkedinIcon, ScholarIcon } from './Icons'
import {
  achievements, certifications, community, experience, leadership, links, publications, scholarStats, skillGroups,
} from './data'

const nav = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Research', '#research'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

const socials = [
  { label: 'GitHub', href: links.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: links.linkedin, Icon: LinkedinIcon },
  { label: 'Google Scholar', href: links.scholar, Icon: ScholarIcon },
]

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-hairline-soft bg-canvas/95">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-base font-semibold text-ink" onClick={() => setOpen(false)}>
          <span className="grid size-7 place-items-center rounded-md bg-primary text-[13px] font-semibold text-white" aria-hidden>
            AK
          </span>
          Aryan Karande
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.slice(0, 5).map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-medium text-body transition-colors hover:text-ink">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hidden size-10 place-items-center rounded-lg text-body transition-colors hover:bg-card hover:text-ink sm:grid">
            <GithubIcon size={18} />
          </a>
          <a href="#contact" className="btn btn-primary hidden h-10 sm:inline-flex">
            Get in touch
          </a>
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
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-hairline-soft bg-canvas px-4 pb-5 md:hidden">
          {nav.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-hairline-soft py-3.5 text-base text-ink">
              {l}
            </a>
          ))}
          <a href={links.email} className="btn btn-primary mt-5 w-full">
            <Mail size={16} aria-hidden /> Email Aryan
          </a>
        </nav>
      )}
    </header>
  )
}

function Section({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-hairline-soft">
      <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-14">
          <h2 className="display-lg max-w-[720px]">{title}</h2>
          {aside}
        </div>
        {children}
      </div>
    </section>
  )
}

// Wraps measured figures (+25%, 40%, 1,000+) in bright tabular numerals.
function Metric({ text }: { text: string }) {
  const parts = text.split(/(\d[\d,]*\+?%?)/)
  return (
    <>
      {parts.map((p, i) =>
        /\d+%/.test(p) ? (
          <span key={i} className="tnum font-medium text-ink">{p}</span>
        ) : (
          p
        ),
      )}
    </>
  )
}

function About() {
  const facts = [
    ['Now', 'AI Engineer, pi-labs.ai'],
    ['Based', 'Pune, India'],
    ['Degree', 'B.Tech IT, VIT Pune — CGPA 8.54/10'],
    ['Next', 'MS in Computer Science, deep learning'],
    ['Languages', 'English, Marathi, Hindi'],
  ]
  return (
    <Section id="about" title="Research instincts, production habits.">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div className="max-w-[640px] space-y-5 text-lg leading-[1.7]">
          <p className="text-ink">
            I work where model research meets deployment: speech recognition pipelines measured in WER and DER,
            multimodal embeddings aligned with contrastive learning, and face-analytics systems that catch
            deepfakes during video KYC.
          </p>
          <p>
            At pi-labs.ai I moved from intern to AI Engineer, building deepfake-prevention and speaker-recognition
            modules and now scaling Triton inference for speech workloads. Before that I tuned vector search and
            RAG pipelines on AWS at avivo.ai.
          </p>
          <p>
            Alongside industry work I co-authored a Markovian Transformer that brings learned transition priors
            into attention, and a framework that unifies text, image, audio and video retrieval. I want to push
            this further through an MS focused on speech, vision and multimodal architectures.
          </p>
        </div>
        <dl className="self-start rounded-2xl border border-hairline bg-card p-2">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[96px_1fr] gap-4 rounded-lg px-4 py-3.5 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-hairline-soft">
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
      <ol className="border-t border-hairline">
        {experience.map((e) => (
          <li key={e.role + e.period} className="grid gap-4 border-b border-hairline py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <p className="tnum font-mono text-[13px] text-muted">{e.period}</p>
              <p className="mt-2 text-base font-semibold text-ink">{e.org}</p>
              <p className="text-sm text-muted">{e.place}</p>
            </div>
            <div>
              <h3 className="display-sm">{e.role}</h3>
              <p className="mt-1.5 text-sm text-muted">{e.focus}</p>
              <ul className="mt-5 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-base leading-relaxed">
                    <span className="mt-[0.7em] size-1 shrink-0 rounded-full bg-link" aria-hidden />
                    <span><Metric text={p} /></span>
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
    <Section
      id="skills"
      title="Technical skills"
      aside={<p className="text-sm text-muted">Years of hands-on use, as listed on my résumé.</p>}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.name} className="rounded-xl border border-hairline bg-card p-5 sm:p-6">
            <h3 className="text-base font-semibold">{g.name}</h3>
            <ul className="mt-4">
              {g.items.map(([name, yrs]) => (
                <li key={name} className="flex items-center justify-between gap-4 border-t border-hairline-soft py-3">
                  <span className="text-base text-ink">{name}</span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="flex gap-1" aria-hidden>
                      {[1, 2, 3, 4].map((k) => (
                        <i key={k} className={`h-1.5 w-4 rounded-sm ${k <= yrs ? 'bg-link' : 'bg-card-elevated'}`} />
                      ))}
                    </span>
                    <span className="tnum w-12 text-right font-mono text-xs text-muted">
                      {yrs} {yrs === 1 ? 'yr' : 'yrs'}
                    </span>
                  </span>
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
      body: 'A transformer that integrates learned Markov transition priors directly into the attention logits, giving interpretable, linear-memory sequence modelling with strong long-context performance.',
      result: 'Presented at IEEE AIQSA-25, Nagpur, December 2025.',
      tags: ['Attention', 'Sequence modelling', 'Long context'],
      visual: <AttentionMatrix />,
    },
    {
      title: 'Unified Multimodal Knowledge Integration Framework',
      period: 'Jan 2025 — May 2025',
      meta: 'Team of 5 · Co-author',
      body: 'Aligns text, image, audio and video embeddings through contrastive learning for efficient cross-modal retrieval, backed by a secure, scalable graph-based retrieval system built for distributed environments.',
      result: '15% improvement in MAP and NDCG over LLaVA and ImageBind.',
      tags: ['Contrastive learning', 'Cross-modal retrieval', 'Graph retrieval'],
      visual: <EmbeddingDiagram />,
    },
  ]
  return (
    <Section id="projects" title="Featured projects">
      <div className="space-y-6">
        {items.map((p, i) => (
          <article key={p.title} className="relative grid items-center gap-10 overflow-hidden rounded-2xl border border-hairline bg-card p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-12">
            <div className={`spotlight size-[420px] opacity-60 ${i % 2 ? '-left-40 -bottom-40' : '-right-40 -top-40'}`} aria-hidden />
            <div className={`relative ${i % 2 ? 'lg:order-2' : ''}`}>
              <p className="tnum font-mono text-[13px] text-muted">{p.period} · {p.meta}</p>
              <h3 className="mt-3 text-[clamp(1.6rem,3vw,2rem)] leading-tight tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-4 text-base leading-relaxed">{p.body}</p>
              <p className="mt-5 rounded-lg border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink">
                <Metric text={p.result} />
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full bg-card-elevated px-3 py-1 text-xs text-body">{t}</li>
                ))}
              </ul>
            </div>
            <div className="relative mx-auto w-full max-w-[440px] rounded-xl bg-canvas-deep p-5 sm:p-7">{p.visual}</div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Research() {
  const stats = [
    ['Citations', scholarStats.citations],
    ['h-index', scholarStats.hIndex],
    ['Publications', scholarStats.papers],
  ] as const
  return (
    <Section
      id="research"
      title="Research & publications"
      aside={
        <a href={links.scholar} target="_blank" rel="noreferrer" className="btn btn-outline">
          <ScholarIcon /> Verify on Google Scholar <ArrowUpRight size={14} aria-hidden className="text-muted" />
        </a>
      }
    >
      <dl className="mb-10 flex flex-wrap gap-x-12 gap-y-4">
        {stats.map(([k, v]) => (
          <div key={k} className="flex items-baseline gap-3">
            <dd className="tnum font-mono text-2xl text-ink">{v}</dd>
            <dt className="text-sm text-muted">{k}</dt>
          </div>
        ))}
        <p className="self-center text-sm text-muted-soft">Google Scholar, December 2026</p>
      </dl>
      <ol className="border-t border-hairline">
        {publications.map((p) => (
          <li key={p.title} className="grid gap-2 border-b border-hairline py-7 sm:grid-cols-[72px_1fr_auto] sm:gap-8">
            <span className="tnum font-mono text-[13px] text-muted sm:pt-1">{p.year}</span>
            <div className="min-w-0">
              <h3 className="text-lg font-medium leading-snug tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">
                {p.authors.split('A Karande').map((s, i, arr) => (
                  <span key={i}>
                    {s}
                    {i < arr.length - 1 && <strong className="whitespace-nowrap font-semibold text-ink">A Karande</strong>}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-sm italic text-muted">{p.venue}</p>
            </div>
            <div className="flex items-start gap-2 sm:justify-end">
              {p.note && (
                <span className="rounded-full bg-primary/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-link">
                  {p.note}
                </span>
              )}
              {p.cited ? (
                <span className="tnum rounded-full bg-card-elevated px-2.5 py-1 font-mono text-[11px] text-body">
                  cited {p.cited}
                </span>
              ) : null}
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
      <div className="grid gap-8 rounded-2xl border border-hairline bg-card p-6 sm:p-10 md:grid-cols-[1fr_auto]">
        <div>
          <h3 className="display-sm">Bachelor of Technology in Information Technology</h3>
          <p className="mt-2 text-base text-ink">Vishwakarma Institute of Technology, Pune</p>
          <p className="mt-5 max-w-[620px] text-base leading-relaxed">
            Ranked among the top 10 students in the department, published five research papers during the degree,
            and led the department to victory in Vishwakarandak.
          </p>
        </div>
        <dl className="flex gap-10 md:flex-col md:gap-5 md:text-right">
          <div>
            <dt className="text-sm text-muted">CGPA</dt>
            <dd className="tnum mt-1 font-mono text-3xl text-ink">8.54<span className="text-base text-muted">/10</span></dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Period</dt>
            <dd className="tnum mt-1 font-mono text-sm text-ink">Dec 2021 — May 2025</dd>
          </div>
        </dl>
      </div>
    </Section>
  )
}

function Credentials() {
  return (
    <Section id="certifications" title="Certifications & achievements">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="mb-4 text-lg font-semibold">Certifications</h3>
          <ul className="border-t border-hairline">
            {certifications.map((c) => (
              <li key={c.name} className="border-b border-hairline">
                <a href={c.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-4">
                  <span className="min-w-0">
                    <span className="block text-base text-ink group-hover:underline group-hover:decoration-link">{c.name}</span>
                    <span className="block text-sm text-muted">{c.issuer}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="tnum font-mono text-xs text-muted">{c.date}</span>
                    <ArrowUpRight size={16} className="text-muted transition-colors group-hover:text-link" aria-label="View certificate" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">Achievements</h3>
          <ul className="border-t border-hairline">
            {achievements.map((a) => (
              <li key={a.what} className="flex items-center justify-between gap-4 border-b border-hairline py-4">
                <span className="min-w-0">
                  <span className="block text-base text-ink">{a.what}</span>
                  <span className="block text-sm text-muted">{a.where}</span>
                </span>
                {a.when && <span className="tnum shrink-0 font-mono text-xs text-muted">{a.when}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Leadership() {
  return (
    <Section id="leadership" title="Leadership & community">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <ol className="relative space-y-8 border-l border-hairline-strong pl-7">
          {leadership.map((l) => (
            <li key={l.role + l.org} className="relative">
              <span className="absolute -left-[33px] top-[7px] size-[11px] rounded-full border-2 border-canvas bg-hairline-strong" aria-hidden />
              <p className="tnum font-mono text-xs text-muted">{l.period}</p>
              <h3 className="mt-1.5 text-lg font-semibold">{l.role}</h3>
              <p className="text-sm text-muted">{l.org}</p>
              <p className="mt-2 max-w-[560px] text-base leading-relaxed"><Metric text={l.detail} /></p>
            </li>
          ))}
        </ol>
        <div className="self-start rounded-2xl border border-hairline bg-card p-6 sm:p-8">
          <p className="tnum font-mono text-xs text-muted">{community.period} · {community.place}</p>
          <h3 className="mt-2 display-sm">{community.role}</h3>
          <p className="mt-4 text-base leading-relaxed">{community.detail}</p>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-hairline-soft">
      <div className="spotlight left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-80" aria-hidden />
      <div className="relative mx-auto max-w-[1200px] px-4 py-24 text-center sm:px-6 sm:py-32">
        <h2 className="display-lg mx-auto max-w-[760px]">
          Working on speech, vision or multimodal models? Let’s talk.
        </h2>
        <p className="mx-auto mt-5 max-w-[520px] text-lg leading-relaxed">
          Research collaborations, graduate programmes and engineering roles. Email is the fastest way to reach me.
        </p>
        <a href={links.email} className="btn btn-primary mt-9 h-12 px-6 text-base">
          <Mail size={17} aria-hidden /> {links.emailText}
        </a>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <Icon /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-hairline-soft">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-muted">© 2026 Aryan Karande · Pune, India</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {[...socials, { label: 'Email', href: links.email }].map((s) => (
            <li key={s.label}>
              <a href={s.href} className="text-body transition-colors hover:text-ink" {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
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
      <Footer />
    </>
  )
}
