import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Flashlight, MoonStar, Mouse, ShieldCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Reveal, Section, SourceTag, Stat } from '../components/ui'
import { Alien } from '../components/Alien'
import { asset } from '../components/Figure'
import { CHAPTERS, SERVICE_URL, href } from '../lib/router'

const ease = [0.22, 1, 0.36, 1] as const

function Dunes() {
  // 달빛이 닿은 모래 언덕 — 세 겹의 부드러운 능선
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38vh] min-h-[220px] w-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="dune-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-soft-blue)', stopOpacity: 0.14 }} />
          <stop offset="0.5" style={{ stopColor: 'var(--color-midnight)', stopOpacity: 0.9 }} />
          <stop offset="1" style={{ stopColor: 'var(--color-deep)' }} />
        </linearGradient>
        <linearGradient id="dune-mid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-card)' }} />
          <stop offset="0.6" style={{ stopColor: 'var(--color-deep)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-deep)' }} />
        </linearGradient>
        <linearGradient id="dune-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-card)' }} />
          <stop offset="0.35" style={{ stopColor: 'var(--color-deep)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-deep)' }} />
        </linearGradient>
      </defs>
      <path d="M0 210 C 220 150, 380 120, 560 165 S 900 250, 1080 175 S 1330 110, 1440 140 L1440 400 L0 400 Z" fill="url(#dune-back)" />
      <path d="M0 290 C 180 240, 360 200, 600 250 S 980 330, 1200 255 S 1380 225, 1440 240 L1440 400 L0 400 Z" fill="url(#dune-mid)" />
      <path d="M0 290 C 180 240, 360 200, 600 250 S 980 330, 1200 255 S 1380 225, 1440 240" fill="none" style={{ stroke: 'var(--color-soft-blue)', strokeOpacity: 0.28 }} strokeWidth="1.2" />
      <path d="M0 350 C 260 310, 520 300, 760 335 S 1180 380, 1440 330 L1440 401 L0 401 Z" fill="url(#dune-front)" />
      <path d="M0 350 C 260 310, 520 300, 760 335 S 1180 380, 1440 330" fill="none" style={{ stroke: 'var(--color-soft-blue)', strokeOpacity: 0.12 }} strokeWidth="1" />
    </svg>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const moonY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-10%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const enter = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay: d, ease },
  })

  return (
    <section ref={ref} className="bg-hero relative flex min-h-[100svh] items-center overflow-hidden" aria-label="소개">
      <div className="sky-stars twinkle pointer-events-none absolute inset-0" aria-hidden />

      {/* 초승달 + 달빛 */}
      <motion.div
        aria-hidden
        style={{ y: moonY }}
        className="pointer-events-none absolute right-[3%] top-[8%] w-[min(46vw,420px)] sm:right-[6%] md:right-[10%] md:top-[15%] md:w-[min(30vw,400px)]"
      >
        <div className="glow-moon absolute -inset-[30%] -translate-x-[12%] translate-y-[8%] opacity-80" />
        <motion.img
          src={asset('images/moon-crescent.webp')}
          alt=""
          width={1100}
          height={1100}
          decoding="async"
          fetchPriority="high"
          className="moon-render relative -ml-[14%] -mt-[14%] aspect-square w-[128%] max-w-none select-none"
          draggable={false}
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease }}
        />
      </motion.div>

      <Dunes />

      <motion.div style={{ y: textY, opacity: fade }} className="container-wide relative z-10 pb-[18vh] pt-28">
        <motion.p className="t-eyebrow" {...enter(0.1)}>
          UX/UI 2 · 기획 포트폴리오
        </motion.p>
        <motion.h1 className="t-display mt-6" {...enter(0.2)}>
          아비터
        </motion.h1>
        <motion.p className="mt-5 text-[clamp(1.2rem,2.4vw,1.75rem)] font-semibold tracking-[-0.025em] text-soft-blue" {...enter(0.32)}>
          밤을 함께 건너는 외계인 친구
        </motion.p>
        <motion.div className="mt-10 flex max-w-sm flex-col gap-3 min-[440px]:max-w-none min-[440px]:flex-row min-[440px]:flex-wrap min-[440px]:items-center" {...enter(0.46)}>
          <a href={href('overview')} className="btn btn-primary">
            기획 살펴보기 <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a href={SERVICE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            실제 서비스 열기 <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#intro"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('intro')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
        }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs text-muted transition-colors hover:text-heading"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        aria-label="아래로 스크롤"
      >
        <Mouse className="h-5 w-5" strokeWidth={1.5} aria-hidden />
        <span>Scroll</span>
      </motion.a>
    </section>
  )
}

const CORES = [
  {
    icon: Flashlight,
    k: '무서움을 ‘정체 찾기 놀이’로',
    d: '벽의 그림자를 비추면 귀여운 동물로 변하고, 밤의 소리를 맞히며 어둠의 정체를 직접 확인합니다.',
  },
  {
    icon: MoonStar,
    k: '잠자리를 ‘미션 루틴’으로',
    d: '양치 · 잠옷 · 인사 · 기분 이야기 · 자장가 5개 미션이 매일 밤 같은 순서의 잠들기 습관을 만듭니다.',
  },
  {
    icon: ShieldCheck,
    k: '개인정보 0, 운영비 0',
    d: '회원가입 · 위치 · 서버 저장 없이 기기에만 기록하고, 광고 · 결제가 없어 보호자가 안심하고 맡길 수 있습니다.',
  },
]

const STAGES = [
  { tag: '초기 기획', title: 'SF 탐사 앱', d: '미확인 현상을 GIS 지도에 제보 · 추적 · 검증' },
  { tag: '1차 수정', title: '어린이 창작 앱', d: '외계인 커스터마이징 · 가상 지도 · 밤 친구 모드' },
  { tag: '최종 구현', title: '듀얼 모드 웹', d: '어린이의 밤 공포 완화 + 성인의 잠들기 전 휴식' },
]

export default function Home() {
  useEffect(() => {
    document.title = '아비터 ABITER — 밤을 함께 건너는 외계인 친구 | UX/UI 기획 포트폴리오'
  }, [])

  return (
    <>
      <Hero />

      {/* 메인 카피 */}
      <Section id="intro" tone="night" className="!pt-16 md:!pt-24">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="t-eyebrow">Core</p>
          <h2 className="mt-6 text-[clamp(2.2rem,5.6vw,4.6rem)] font-bold leading-[1.12] tracking-[-0.045em] text-title">
            무서운 밤을 놀이로,
            <br />
            <span className="text-soft-blue">걱정 많은 밤을 쉼으로.</span>
          </h2>
          <p className="t-lead mx-auto mt-10 max-w-2xl">
            아비터는 아이가 잠들기 전 10분을 외계인 친구와의 놀이 루틴으로 바꾸고, 아이가 잠든 뒤에는 같은 친구가
            보호자의 휴식을 돕는 가족용 밤 루틴 웹 서비스입니다.
          </p>
          <div className="mt-8 flex justify-center">
            <SourceTag>13주차 기획서 최종 수정안 · 1장 핵심</SourceTag>
          </div>
        </Reveal>
      </Section>

      {/* 세 가지 핵심 */}
      <Section tone="deep">
        <Reveal className="mb-16 max-w-2xl md:mb-24">
          <p className="t-eyebrow mb-5">Three Cores</p>
          <h2 className="t-h2">세 가지로 정리한 아비터의 핵심.</h2>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-3">
          {CORES.map((c, i) => (
            <Reveal
              as="li"
              key={c.k}
              delay={i * 0.06}
              className="surface-glass flex flex-col p-8 transition-colors duration-500 hover:bg-hover md:p-9"
            >
              <span className="icon-orb">
                <c.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <p className="mt-8 font-mono text-xs text-faint">0{i + 1}</p>
              <h3 className="t-h3 mt-2">{c.k}</h3>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{c.d}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 두 개의 밤 */}
      <Section tone="night">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center md:mb-24">
          <p className="t-eyebrow mb-5">One Friend, Two Nights</p>
          <h2 className="t-h2">한 캐릭터, 두 분위기.</h2>
          <p className="t-lead mt-6">
            처음 접속하면 모드를 고릅니다. 같은 외계인 친구가 아이에게는 놀이 공간을, 어른에게는 조용한 쉼터를 엽니다.
          </p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              mode: 'KIDS MODE',
              name: '어린이 모드',
              sub: 'Colorful Space Playground',
              menus: '홈 · 만들기 · 내 친구 · 내 행성 · 밤 모험 · 잠자리 · 보물함',
              count: '7',
              alien: 'big-happy' as const,
              colors: ['#1C0C66', '#6B3BFF', '#FFC83D', '#2FD8B0', '#3FD0FF', '#FF5FA2'],
            },
            {
              mode: 'ADULT MODE',
              name: '성인 모드',
              sub: 'Midnight Sanctuary',
              menus: '밤 공간 · 대화 · 사운드 · 생각 비우기 · 감정 기록 · 수면 타이머',
              count: '6',
              alien: 'sleepy-nightcap' as const,
              colors: ['#06070F', '#6B45F0', '#9D7BFF', '#7FE6D3', '#ECEBFF'],
            },
          ].map((m, i) => (
            <Reveal key={m.mode} delay={i * 0.08} className="surface-card relative flex flex-col overflow-hidden p-8 md:p-12">
              <div aria-hidden className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 ${i === 0 ? 'glow-lavender' : 'glow-moon'}`} />
              <Alien variant={m.alien} className="absolute right-6 top-8 w-[72px] sm:right-10 sm:w-[96px] md:w-[110px]" />
              <p className="font-mono text-xs tracking-[0.2em] text-faint">{m.mode}</p>
              <h3 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-heading md:text-4xl">{m.name}</h3>
              <p className="mt-2 text-muted">{m.sub}</p>
              <div className="mt-10 flex items-baseline gap-2">
                <span className="text-6xl font-semibold tracking-[-0.04em] text-title">{m.count}</span>
                <span className="text-muted">개 메뉴</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.menus}</p>
              <div className="mt-auto flex gap-2 pt-10" aria-label={`${m.name} 컬러 팔레트`}>
                {m.colors.map((c) => (
                  <span key={c} title={c} className="h-6 w-6 rounded-full border border-line-strong" style={{ background: c }} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="t-caption mt-6 text-center">팔레트 출처 · 11주차 기획서 수정본 5-1 컬러 시스템</p>
      </Section>

      {/* 실적 수치 */}
      <Section tone="slate">
        <Reveal className="mb-14 max-w-2xl md:mb-20">
          <p className="t-eyebrow mb-5">Built</p>
          <h2 className="t-h2">기획서에서 실제로 동작하는 서비스까지.</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          <Reveal>
            <Stat value="20" unit="개" label="구현 화면" sub="어린이 12 · 성인 6 · 공통 2" />
          </Reveal>
          <Reveal delay={0.06}>
            <Stat value="5,900" unit="줄" label="코드 규모(약)" sub="JS/JSX 약 4,700 + CSS 약 1,200" />
          </Reveal>
          <Reveal delay={0.12}>
            <Stat value="0" unit="개" label="외부 에셋" sub="그래픽 · 소리 모두 직접 생성" />
          </Reveal>
          <Reveal delay={0.18}>
            <Stat value="0" unit="원" label="월 운영비" sub="GitHub Pages 무료 배포" />
          </Reveal>
        </div>
        <div className="mt-12">
          <SourceTag>13주차 기획서 최종 수정안 · 8장 실적</SourceTag>
        </div>
      </Section>

      {/* 기획의 변화 */}
      <Section tone="night">
        <Reveal className="mb-16 max-w-2xl md:mb-20">
          <p className="t-eyebrow mb-5">Evolution</p>
          <h2 className="t-h2">관측에서 창작으로, 그리고 가족의 밤으로.</h2>
          <p className="t-lead mt-6">설문과 구현 과정의 발견을 따라 기획의 중심이 두 번 이동했습니다.</p>
        </Reveal>
        <ol className="relative grid gap-10 border-l border-line-strong pl-8 md:grid-cols-3 md:gap-0 md:border-l-0 md:pl-0">
          <span aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-line-strong md:block" />
          {STAGES.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative md:pr-10">
              <span
                aria-hidden
                className={`absolute -left-[37px] top-0 h-[11px] w-[11px] rounded-full ring-4 ring-soft-blue/10 md:static md:mb-7 md:block ${
                  i === 2 ? 'bg-lavender' : 'bg-soft-blue'
                }`}
              />
              <p className="font-mono text-xs text-soft-blue">0{i + 1}</p>
              <p className="mt-2 text-xs font-medium tracking-wide text-faint">{s.tag}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-heading">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-14">
          <a href={href('research')} className="link group inline-flex items-center gap-1.5">
            리서치와 피벗 과정 보기
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
        </Reveal>
      </Section>

      {/* 챕터 목차 */}
      <Section tone="deep" wide>
        <Reveal className="mb-12 md:mb-16">
          <p className="t-eyebrow mb-5">Chapters</p>
          <h2 className="t-h2">기획서를 여섯 장으로 읽기.</h2>
        </Reveal>
        <ul className="border-t border-line">
          {CHAPTERS.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.04}>
              <a
                href={href(c.id)}
                className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 border-b border-divider px-2 py-8 transition-colors duration-500 hover:bg-hover md:grid-cols-[80px_1fr_1.3fr_auto] md:gap-8 md:py-10"
              >
                <span className="font-mono text-sm text-faint">{c.no}</span>
                <span className="text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-heading transition-colors duration-300 group-hover:text-soft-blue">
                  {c.title}
                </span>
                <span className="hidden text-[0.95rem] leading-relaxed text-muted md:block">{c.summary}</span>
                <ArrowRight
                  className="h-5 w-5 text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-heading"
                  aria-hidden
                />
              </a>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* CTA */}
      <section className="bg-band-up py-24 md:py-32">
        <Reveal className="container-wide">
          <div className="surface-glass relative overflow-hidden px-8 py-16 text-center md:px-16 md:py-24">
            <div aria-hidden className="glow-moon pointer-events-none absolute -bottom-1/2 left-1/2 h-[140%] w-[80%] -translate-x-1/2" />
            <div aria-hidden className="glow-lavender pointer-events-none absolute -right-[10%] -top-1/2 h-full w-1/2" />
            <div className="relative">
              <Alien variant="big-smile" float className="mx-auto w-[84px] md:w-[104px]" />
              <p className="mt-8 text-[clamp(1.5rem,3.2vw,2.4rem)] font-semibold leading-snug tracking-[-0.035em] text-heading">
                “어두운 곳이 무서울 땐,
                <br />
                나만의 <span className="text-soft-blue">우주 친구</span>와 함께 탐험해 보자.”
              </p>
              <p className="t-caption mt-6">아비터 핵심 메시지 · 6주차 · 11주차 기획서</p>
              <a href={SERVICE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10">
                아비터 서비스 열기 <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
