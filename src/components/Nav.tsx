import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CHAPTERS, SERVICE_URL, href, type RouteId } from '../lib/router'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Moon className="h-[18px] w-[18px] text-moonlight" strokeWidth={1.8} aria-hidden />
      <span className="text-[0.95rem] font-bold tracking-[0.28em] text-title">
        ABIT<span className="text-lavender">ER</span>
      </span>
    </span>
  )
}

export function Nav({ route }: { route: RouteId }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [route])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-line bg-overlay backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-wide flex h-14 items-center justify-between md:h-16" aria-label="주요 메뉴">
        <a href={href('home')} className="text-heading" aria-label="아비터 홈">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {CHAPTERS.map((c) => {
            const active = route === c.id
            return (
              <li key={c.id}>
                <a
                  href={href(c.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-[0.84rem] transition-[color,background-color] duration-300 ${
                    active ? 'bg-hover text-title' : 'text-muted hover:bg-hover hover:text-heading'
                  }`}
                >
                  {c.title}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SERVICE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            서비스 열기 <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-heading transition-colors hover:bg-hover lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-line bg-night lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-wide py-6">
              {CHAPTERS.map((c, i) => (
                <motion.li
                  key={c.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.35 }}
                >
                  <a
                    href={href(c.id)}
                    aria-current={route === c.id ? 'page' : undefined}
                    className="flex items-baseline gap-4 border-b border-line py-5"
                  >
                    <span className="font-mono text-xs text-faint">{c.no}</span>
                    <span className={`text-2xl font-semibold tracking-tight ${route === c.id ? 'text-soft-blue' : 'text-heading'}`}>
                      {c.title}
                    </span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-8">
                <a
                  href={SERVICE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  실제 서비스 열기 <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
