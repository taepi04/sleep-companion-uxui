import { motion, useReducedMotion } from 'framer-motion'
import { asset } from './Figure'

/** 실제 서비스(taepi04.github.io/myabiter)에서 쓰는 원본 외계인 친구 이미지 */
export type AlienVariant = 'big-happy' | 'big-smile' | 'one-smile' | 'three-smile' | 'sleepy-smile' | 'sleepy-nightcap'

const META: Record<AlienVariant, { w: number; h: number; label: string }> = {
  'big-happy': { w: 329, h: 600, label: '윙크하며 웃는 외계인 친구' },
  'big-smile': { w: 329, h: 600, label: '미소 짓는 외계인 친구' },
  'one-smile': { w: 329, h: 600, label: '눈이 하나인 외계인 친구' },
  'three-smile': { w: 329, h: 600, label: '눈이 셋인 외계인 친구' },
  'sleepy-smile': { w: 329, h: 600, label: '졸린 외계인 친구' },
  'sleepy-nightcap': { w: 334, h: 674, label: '수면 모자를 쓴 졸린 외계인 친구' },
}

export function Alien({
  variant,
  className = '',
  float = false,
  decorative = false,
}: {
  variant: AlienVariant
  className?: string
  float?: boolean
  decorative?: boolean
}) {
  const reduce = useReducedMotion()
  const m = META[variant]
  const img = (
    <img
      src={asset(`images/alien/alien-${variant}.webp`)}
      alt={decorative ? '' : m.label}
      width={m.w}
      height={m.h}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="alien-shadow h-auto w-full select-none"
    />
  )
  if (!float || reduce) return <div className={className}>{img}</div>
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {img}
    </motion.div>
  )
}
