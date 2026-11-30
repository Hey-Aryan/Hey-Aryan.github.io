import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profiles } from './Profiles'
import { WaveField } from './WaveField'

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
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-6 px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-28">
          <div>
            <m.h1 className="display-xl" {...rise(0)}>
              AI Engineer working on speech, vision and multimodal models.
            </m.h1>
            <m.p className="mt-7 max-w-[560px] text-lg leading-relaxed text-body" {...rise(0.12)}>
              I’m Aryan, an AI Engineer at pi-labs.ai in Pune. I build ASR pipelines, scale inference on Triton and
              have worked on deepfake detection for video KYC. I have co-authored seven publications and plan to
              pursue an MS in Computer Science focused on deep learning.
            </m.p>
            <m.ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3" {...rise(0.24)}>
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
          <m.div
            className="relative"
            {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.3, duration: 1.4 } })}
          >
            <div className="spotlight inset-[8%] opacity-70" aria-hidden />
            <WaveField className="relative block h-[200px] w-full sm:h-[300px] lg:h-[500px]" />
          </m.div>
        </div>
      </section>
    </LazyMotion>
  )
}
