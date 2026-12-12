import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { CHAPTERS, href, type Chapter } from '../lib/router'

/** 상세 페이지 상단 히어로 + 페이지 내 목차 + 이전/다음 챕터 */
export function PageShell({
  chapter,
  lead,
  toc,
  children,
}: {
  chapter: Chapter
  lead: ReactNode
  toc: { id: string; label: string }[]
  children: ReactNode
}) {
  const reduce = useReducedMotion()
  useEffect(() => {
    document.title = `${chapter.no} ${chapter.title} — 아비터 ABITER UX/UI 기획`
  }, [chapter])

  const idx = CHAPTERS.findIndex((c) => c.id === chapter.id)
  const prev = CHAPTERS[idx - 1]
  const next = CHAPTERS[idx + 1]

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  return (
    <>
      <header className="relative overflow-hidden bg-night-900 pb-16 pt-36 md:pb-24 md:pt-48">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 60% at 80% 0%, rgb(24 38 90 / 0.75), transparent 70%), linear-gradient(180deg, #0b1230 0%, #070b1a 100%)',
          }}
        />
        <div className="sky-stars pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="container-x relative">
          <motion.p
            className="t-eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Chapter {chapter.no} · {chapter.label}
          </motion.p>
          <motion.h1
            className="t-h1 mt-5 text-ink"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {chapter.title}
          </motion.h1>
          <motion.p
            className="t-lead mt-7 max-w-2xl"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {lead}
          </motion.p>
          {toc.length > 0 && (
            <motion.nav
              aria-label="이 페이지의 목차"
              className="mt-12 flex flex-wrap gap-2"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {toc.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => go(t.id)}
                  className="rounded-full border border-line-strong px-4 py-2 text-[0.82rem] text-mute transition-colors duration-300 hover:border-moon/40 hover:text-ink"
                >
                  {t.label}
                </button>
              ))}
            </motion.nav>
          )}
        </div>
      </header>

      {children}

      <nav aria-label="챕터 이동" className="border-t border-line bg-night-950">
        <div className="container-wide grid md:grid-cols-2">
          {prev ? (
            <a href={href(prev.id)} className="group flex flex-col gap-2 border-b border-line py-10 md:border-b-0 md:border-r md:pr-10">
              <span className="flex items-center gap-2 text-xs text-mute-2">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
                이전 · {prev.no}
              </span>
              <span className="text-2xl font-semibold tracking-tight text-ink">{prev.title}</span>
            </a>
          ) : (
            <a href={href('home')} className="group flex flex-col gap-2 border-b border-line py-10 md:border-b-0 md:border-r md:pr-10">
              <span className="flex items-center gap-2 text-xs text-mute-2">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
                처음으로
              </span>
              <span className="text-2xl font-semibold tracking-tight text-ink">메인</span>
            </a>
          )}
          {next ? (
            <a href={href(next.id)} className="group flex flex-col items-end gap-2 py-10 text-right md:pl-10">
              <span className="flex items-center gap-2 text-xs text-mute-2">
                다음 · {next.no}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="text-2xl font-semibold tracking-tight text-ink">{next.title}</span>
            </a>
          ) : (
            <a href={href('home')} className="group flex flex-col items-end gap-2 py-10 text-right md:pl-10">
              <span className="flex items-center gap-2 text-xs text-mute-2">
                처음으로
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="text-2xl font-semibold tracking-tight text-ink">메인으로 돌아가기</span>
            </a>
          )}
        </div>
      </nav>
    </>
  )
}
