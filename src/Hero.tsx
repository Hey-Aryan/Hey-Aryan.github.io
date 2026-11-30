import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profiles } from './Profiles'

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
        }

  return (
    <LazyMotion features={domAnimation} strict>
      <section id="top" data-tone="dark" className="relative overflow-hidden bg-canvas">
        <div className="spotlight -right-40 -top-56 h-[560px] w-[760px] opacity-50" aria-hidden />
        <div className="relative mx-auto max-w-[1200px] px-4 pt-24 pb-24 sm:px-6 sm:pt-32 sm:pb-32">
          <m.h1 className="display-mega max-w-[980px]" {...rise(0)}>
            AI Engineer working on speech, vision and multimodal models.
          </m.h1>
          <m.p className="mt-8 max-w-[640px] text-lg leading-relaxed text-body" {...rise(0.12)}>
            I’m Aryan, an AI Engineer at pi-labs.ai in Pune. I build ASR pipelines, scale inference on Triton and
            have worked on deepfake detection for video KYC. I have co-authored seven publications and plan to pursue
            an MS in Computer Science focused on deep learning.
          </m.p>
          <m.ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3" {...rise(0.24)}>
            {profiles.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <Icon size={16} className="text-body transition-colors group-hover:text-ink" />
                  <span className="underline decoration-hairline-strong underline-offset-4 transition-colors group-hover:decoration-ink">
                    {label}
                  </span>
                  {href.startsWith('http') && <ArrowUpRight size={13} aria-hidden className="text-muted" />}
                </a>
              </li>
            ))}
          </m.ul>
        </div>
      </section>
    </LazyMotion>
  )
}
