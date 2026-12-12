import { motion, useReducedMotion } from 'framer-motion'
import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

/* ── Reveal: 스크롤 진입 시 부드러운 페이드 인 ── */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section'
}) {
  const reduce = useReducedMotion()
  const M = as === 'li' ? motion.li : as === 'section' ? motion.section : motion.div
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </M>
  )
}

/* ── Section ── */
/** 배경 계층: night(가장 깊은 Main) · deep(Section) · band(Midnight → Deep 그라데이션) */
type Tone = 'night' | 'deep' | 'slate'
const toneClass: Record<Tone, string> = {
  night: 'bg-deep',
  deep: 'bg-night',
  slate: 'bg-band',
}

export function Section({
  id,
  tone = 'night',
  children,
  className = '',
  wide = false,
}: {
  id?: string
  tone?: Tone
  children: ReactNode
  className?: string
  wide?: boolean
}) {
  return (
    <section id={id} className={`${toneClass[tone]} overflow-x-clip py-24 md:py-36 ${className}`} style={{ scrollMarginTop: 72 }}>
      <div className={wide ? 'container-wide' : 'container-x'}>{children}</div>
    </section>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  source,
  align = 'left',
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  source?: string
  align?: 'left' | 'center'
}) {
  return (
    <Reveal className={`mb-14 md:mb-20 ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      {eyebrow && <p className="t-eyebrow mb-5">{eyebrow}</p>}
      <h2 className="t-h2">{title}</h2>
      {lead && <p className="t-lead mt-6">{lead}</p>}
      {source && (
        <div className={`mt-6 ${align === 'center' ? 'flex justify-center' : ''}`}>
          <SourceTag>{source}</SourceTag>
        </div>
      )}
    </Reveal>
  )
}

/* ── 출처 표시 (PDF 주차) ── */
export function SourceTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-night/40 px-3 py-1 text-xs text-faint">
      <span className="h-1 w-1 rounded-full bg-faint" aria-hidden />
      출처 · {children}
    </span>
  )
}

export function Badge({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' | 'ivory' }) {
  const t =
    tone === 'accent'
      ? 'border-lavender/30 text-lavender'
      : tone === 'ivory'
        ? 'border-soft-blue/30 text-soft-blue'
        : 'border-line-strong text-muted'
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.72rem] font-medium tracking-wide ${t}`}>
      {children}
    </span>
  )
}

/* ── 안내 노트 ── */
export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="surface-card flex gap-3 px-5 py-4 text-sm leading-relaxed text-body">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-soft-blue" aria-hidden />
      <div>{children}</div>
    </div>
  )
}

/* ── 표 ── */
export function TableWrap({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <Reveal>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <table className="data-table min-w-[640px]">
          {caption && <caption className="sr-only">{caption}</caption>}
          {children}
        </table>
      </div>
      <p className="t-caption mt-3 md:hidden" aria-hidden>
        ← 표는 옆으로 밀어서 볼 수 있어요
      </p>
    </Reveal>
  )
}

/* ── 수치 ── */
export function Stat({ value, unit, label, sub }: { value: string; unit?: string; label: string; sub?: string }) {
  return (
    <div className="border-t border-line-strong pt-6">
      <div className="flex items-baseline gap-1 text-title">
        <span className="text-[2.6rem] font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">{value}</span>
        {unit && <span className="text-xl font-medium text-body">{unit}</span>}
      </div>
      <p className="mt-3 text-[0.95rem] font-medium text-heading">{label}</p>
      {sub && <p className="mt-1 text-sm text-faint">{sub}</p>}
    </div>
  )
}

/* ── 인용 ── */
export function PullQuote({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <Reveal>
      <figure className="mx-auto max-w-4xl text-center">
        <blockquote className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold leading-[1.35] tracking-[-0.035em] text-moonlight">
          {children}
        </blockquote>
        {cite && <figcaption className="mt-6 text-sm text-faint">{cite}</figcaption>}
      </figure>
    </Reveal>
  )
}

/* ── 점 목록 ── */
export function DotList({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 text-[0.98rem] leading-relaxed text-body">
          <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-soft-blue" aria-hidden />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

export function Divider() {
  return <hr className="my-16 border-divider md:my-24" />
}
