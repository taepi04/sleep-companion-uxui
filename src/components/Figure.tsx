import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

/** 원본 품질 이미지 + 확대 보기(라이트박스) */
export function Figure({
  src,
  alt,
  caption,
  width,
  height,
  frame = 'dark',
  className = '',
  imgClassName = '',
  zoomable = true,
}: {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
  frame?: 'dark' | 'light' | 'none'
  className?: string
  imgClassName?: string
  zoomable?: boolean
}) {
  const [open, setOpen] = useState(false)
  const frameCls =
    frame === 'light'
      ? 'bg-[#f3f3f6] p-3 md:p-5'
      : frame === 'dark'
        ? 'bg-slate-800/60 p-3 md:p-5 border border-line'
        : ''
  return (
    <figure className={className}>
      <button
        type="button"
        disabled={!zoomable}
        onClick={() => setOpen(true)}
        className={`group relative block w-full overflow-hidden rounded-2xl text-left ${frameCls} ${zoomable ? 'cursor-zoom-in' : 'cursor-default'}`}
        aria-label={zoomable ? `${alt} — 크게 보기` : alt}
      >
        <img
          src={asset(src)}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={`h-auto w-full rounded-lg ${imgClassName}`}
        />
        {zoomable && (
          <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-night-950/70 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-4 w-4" aria-hidden />
          </span>
        )}
      </button>
      {caption && <figcaption className="t-caption mt-4">{caption}</figcaption>}
      {zoomable && <Lightbox open={open} onClose={() => setOpen(false)} src={src} alt={alt} />}
    </figure>
  )
}

function Lightbox({ open, onClose, src, alt }: { open: boolean; onClose: () => void; src: string; alt: string }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] overflow-auto bg-night-950/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ink transition-colors hover:bg-white/20"
            aria-label="닫기"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div className="flex min-h-full items-center justify-center p-4 md:p-12">
            <img
              src={asset(src)}
              alt={alt}
              className="h-auto w-full max-w-[1800px] rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
