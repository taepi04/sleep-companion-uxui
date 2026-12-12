import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { PageShell } from '../components/PageShell'
import { Badge, DotList, Note, PullQuote, Reveal, Section, SectionHeader, SourceTag, Stat, TableWrap } from '../components/ui'
import { CHAPTERS } from '../lib/router'

const chapter = CHAPTERS[5]

const UT_OVERVIEW: [string, string][] = [
  ['목적', '13주차 기획서의 목표치(과정 완수성 · 직관성 · 정서 안전성 · 보호자 신뢰)를 기준으로 실제 웹의 사용성을 확인하고 개선점을 찾는다.'],
  ['일정', '2026.12.01 (화) 2명 · 12.03 (목) 2명 · 12.04 (금) 1명'],
  ['참가자', '21~23세 5명 (대학생 4명, 직장인 1명) · 보호자 관점 1명, 성인 휴식 관점 2명 포함'],
  ['기기', 'iPhone · Galaxy · iPad · MacBook · Galaxy Z Flip (Safari · Chrome · Samsung Internet)'],
  ['방법', '1인당 25~30분 · 과제 10개 수행 + 소리 내어 생각하기(Think-aloud) → 사후 SUS 설문 · 만족도 · 인터뷰'],
  ['판정 기준', '● 혼자 성공 · ▲ 진행자 안내 후 성공 · ✕ 제한 시간 내 실패'],
]

const TASKS: [string, string, string][] = [
  ['T1', '모드 선택', '●●●●●'],
  ['T2', '외계인 만들기', '●●●●●'],
  ['T3', '대화 · 능력', '●●●●▲'],
  ['T4', '행성 배치', '▲●●●●'],
  ['T5', '그림자 게임', '●●●●●'],
  ['T6', '잠자리 미션', '●●●●●'],
  ['T7', '꿈나라 이야기', '●●●●▲'],
  ['T8', '보물함 열기', '●▲●●●'],
  ['T9', '성인 체크인', '●●▲●●'],
  ['T10', '수면 타이머', '●●✕●▲'],
]

type P = {
  no: string
  name: string
  age: number
  role: string
  device: string
  when: string
  minutes: number
  sus: string
  grade: string
  result: string
  context: string
  quote: string
  scores: number[]
  blockers: string[]
  suggestions: string[]
}

const PEOPLE: P[] = [
  {
    no: '#01',
    name: '김지유',
    age: 23,
    role: '대학생 (시각디자인 전공)',
    device: 'iPhone 15 · Safari',
    when: '2026.12.01 (화) 14:00',
    minutes: 28,
    sus: '90.0',
    grade: 'A (우수)',
    result: '9 / 1 / 0',
    context: '조카(5세)에게 보여 준다고 가정하고 사용',
    quote: '캐릭터가 진짜 내 친구 같아서 매일 밤 들어와서 인사하고 싶어요.',
    scores: [5, 5, 4, 5, 4],
    blockers: [
      'T4 · 내 행성 — 장식을 끌어다 놓는 도중 화면이 같이 스크롤되어 장식이 엉뚱한 곳에 놓였다. 두 번 실패한 뒤 진행자가 “톡 눌러 놓기”를 알려 주어 해결 (약 1분 30초 지연)',
    ],
    suggestions: [
      '행성 화면에 “끌어 놓기 / 톡 눌러 놓기” 안내를 처음 한 번 보여 주기',
      '읽어주기 음성의 속도 · 높낮이 선택 옵션 제공',
      '잠긴 아이템에 “별 ○개 더 모으면 열려요” 진행률 표시',
    ],
  },
  {
    no: '#02',
    name: '이정인',
    age: 21,
    role: '대학생 (컴퓨터공학 전공)',
    device: 'Galaxy S23 · Chrome',
    when: '2026.12.01 (화) 16:00',
    minutes: 26,
    sus: '82.5',
    grade: 'A (우수)',
    result: '9 / 1 / 0',
    context: '게임을 좋아하는 사용자 관점에서 재미 요소 중심으로 사용',
    quote: '그림자 게임은 진짜 좋은 아이디어인데, 너무 빨리 끝나서 아쉬워요.',
    scores: [4, 4, 5, 3, 4],
    blockers: [
      'T8 · 보물함 — 별이 부족해 아이템을 열 수 없었는데, 어디서 별을 더 모아야 하는지 안내가 없어 1분 넘게 머물렀다. 진행자가 잠자리 미션을 하면 별이 생긴다고 알려 준 뒤 해결 (약 1분 20초 지연)',
    ],
    suggestions: ['그림자 게임에 단계(그림자 개수 · 흐림 정도) 추가', '잠긴 대화 · 아이템에 해금 조건과 남은 별 개수 표시', '보물함에 “별 모으는 방법” 바로가기 추가'],
  },
  {
    no: '#03',
    name: '한서영',
    age: 21,
    role: '대학생 (아동학 전공)',
    device: 'iPad 10세대 · Safari',
    when: '2026.12.03 (목) 15:00',
    minutes: 30,
    sus: '70.0',
    grade: 'B (양호)',
    result: '8 / 1 / 1',
    context: '6세 동생을 재우는 보호자라고 가정하고 사용',
    quote: '잠자리 미션은 동생한테 바로 써 보고 싶어요. 다만 동생은 글을 못 읽어서 읽어주기가 처음부터 켜져 있으면 좋겠어요.',
    scores: [4, 5, 3, 4, 4],
    blockers: [
      'T9 · 성인 모드 전환 — 상단 “모드” 버튼을 설정 메뉴로 생각해 소리 설정부터 열어 봤다. 진행자 안내 후 전환 (약 1분 지연)',
      'T10 · 수면 타이머 — 원형 다이얼을 손가락으로 돌리는 방식이라고 생각하고 원을 문질렀으나 반응이 없었다. 아래 슬라이더를 찾지 못한 채 제한 시간이 지나 과제 실패로 기록',
    ],
    suggestions: [
      '어린이 모드에서 “읽어 주기”를 기본으로 켜거나 첫 화면에서 묻기',
      '“모드” 버튼 이름을 “어른 모드 / 어린이 모드”처럼 바뀔 대상이 보이게 변경',
      '수면 타이머의 시간 조절 슬라이더를 원형 다이얼 가까이 배치하거나, 다이얼 자체를 돌릴 수 있게 개선',
    ],
  },
  {
    no: '#04',
    name: '김민서',
    age: 23,
    role: '직장인 (UI 디자이너 인턴)',
    device: 'MacBook Air · Chrome (마우스 · 트랙패드)',
    when: '2026.12.03 (목) 19:00',
    minutes: 25,
    sus: '92.5',
    grade: 'A (우수)',
    result: '10 / 0 / 0',
    context: '잠들기 전 휴식이 필요한 성인 사용자 관점, 성인 모드 위주로 사용',
    quote: '자기 전에 사운드 켜고 타이머 맞춰 두는 용도로는 지금 당장 쓸 수 있을 것 같아요.',
    scores: [5, 4, 5, 4, 5],
    blockers: ['테스트 중 막혀서 진행이 멈춘 구간 없음'],
    suggestions: ['대화 답변 문장 풀 확대, 같은 답변 연속 노출 방지', '감정 기록 내보내기 / 불러오기 기능', 'PC 화면 너비에 맞춘 레이아웃 조정'],
  },
  {
    no: '#05',
    name: '허윤지',
    age: 23,
    role: '대학생 (간호학 전공)',
    device: 'Galaxy Z Flip5 · Samsung Internet',
    when: '2026.12.04 (금) 20:00',
    minutes: 29,
    sus: '65.0',
    grade: 'C (보통)',
    result: '7 / 3 / 0',
    context: '평소 잠들기 어려운 성인 사용자, 기존 수면 앱과 비교하며 사용',
    quote: '기능은 다 좋은데, 처음에 소리가 안 나서 당황했어요. 첫 화면에서 ‘눌러서 소리 켜기’ 같은 안내가 있으면 좋겠어요.',
    scores: [4, 4, 3, 3, 4],
    blockers: [
      'T3 · 내 친구 — 능력 쓰기 버튼을 눌러도 소리가 나지 않아 기능이 안 된 줄 알고 여러 번 눌렀다. 무음 모드가 켜져 있었던 것을 진행자와 함께 확인 (약 1분 지연)',
      'T7 · 꿈나라 이야기 — “다른 길로 다시 듣기”와 “다른 이야기” 버튼의 차이를 헷갈려 같은 이야기를 처음부터 다시 들었다 (약 1분 30초 지연)',
      'T10 · 수면 타이머 — 타이머 시작 후 화면을 끄자 소리가 멈췄다. 화면을 켠 상태로 “화면 어둡게”를 쓰는 방식이라는 안내를 듣고 다시 시도 (도움 후 성공)',
    ],
    suggestions: [
      '첫 화면에 “화면을 눌러 소리를 켜 주세요” 안내 추가',
      '무음 모드 · 소리 꺼짐 상태일 때 화면에 표시',
      '화면이 꺼지면 소리가 멈출 수 있다는 점과 “화면 어둡게” 사용법을 타이머 화면에 안내',
      '이야기 화면 버튼 이름을 “같은 이야기 다른 결말” / “새 이야기 고르기”로 명확하게',
    ],
  },
]

const SCORE_LABELS = ['시각디자인', '캐릭터', '조작', '재미', '편안함']

const PRIORITY: [string, string, string][] = [
  ['1', '첫 화면에 “눌러서 소리 켜기” 안내, 무음 · 소리 꺼짐 상태 표시, 타이머 화면에 “화면 어둡게” 사용 안내', '#05 · 막힘 3건'],
  ['2', '잠긴 대화 · 아이템에 해금 조건과 남은 별 표시, 보물함에 “별 모으는 방법” 바로가기', '#01 · #02'],
  ['3', '“모드” 버튼을 “어른 모드 / 어린이 모드”로 변경, 어린이 모드 읽어주기 기본 켜기', '#03'],
  ['4', '행성 화면 첫 진입 시 “끌어 놓기 / 톡 눌러 놓기” 안내, 캔버스 스크롤 방지', '#01'],
  ['5', '대화 답변 문장 확대 · 반복 방지, 감정 기록 내보내기, 그림자 게임 난이도 단계', '#02 · #04'],
]

const SPENT: [string, string, string, string][] = [
  ['인력 (기획 · 디자인 · 개발)', '1명 × 주 6시간 × 11주 = 66시간 × 10,320원', '681,120원', '환산'],
  ['AI 바이브 코딩 도구', '월 약 3만 원 × 3개월', '약 90,000원', '현금'],
  ['호스팅 · 배포', 'GitHub Pages + Actions', '0원', '현금'],
  ['서버 · 데이터베이스', 'localStorage 사용, 서버 없음', '0원', '현금'],
  ['그래픽 · 사운드 에셋', 'SVG · CSS · Web Audio 직접 제작', '0원', '현금'],
  ['설문 · FGI', 'Google 설문지', '0원', '현금'],
]

const NEXT_BUDGET: [string, string, string][] = [
  ['사용성 테스트 사례비', '어린이 5명 + 보호자 5명 + 성인 5명 = 15명 × 1만 원 상품권', '150,000원'],
  ['AI 바이브 코딩 도구', '월 약 3만 원 × 3개월', '약 90,000원'],
  ['도메인 (선택)', '.com 등 1년', '약 20,000원'],
  ['인력 (환산)', '1명 × 주 6시간 × 12주 = 72시간 × 10,320원', '743,040원'],
]

const ADEQUACY: [string, string, string, string][] = [
  [
    '인력',
    '1명 (기획 · 디자인 · 개발 겸임)',
    'AI 바이브 코딩으로 11주 안에 화면 20개 MVP를 완성 → 현재 범위에는 충분. 동화 · 일러스트 · 음원을 늘리는 Phase 2에는 콘텐츠 협업 인력이 있으면 좋음',
    '적정 · 보완 Phase 2',
  ],
  ['기간', '11주', '계획한 MVP(만들기 · 공간 · 미션 · 도감)에 더해 성인 모드까지 구현 → 일정 내 완료', '적정'],
  ['비용', '현금 약 9만 원', '서버 · 에셋 · 데이터베이스를 쓰지 않는 구조로 지출을 AI 도구 비용으로 한정. 운영비 월 0원', '적정'],
  [
    '기술',
    'React · Vite · localStorage',
    '개인정보를 받지 않는 목표와 일치. 단, 기기를 바꾸면 기록이 옮겨지지 않음 → 내보내기/불러오기 기능 필요',
    '적정 · 보완 기록 이동',
  ],
  ['검증', '사용성 테스트 0회', '5장 목표치를 아직 확인하지 못함. 15만 원 · 2주로 1차 테스트 가능', '보완 필요'],
]

const ROADMAP: { phase: string; sub: string; items: [string, boolean][] }[] = [
  {
    phase: 'Phase 1 · MVP',
    sub: '기존 계획',
    items: [
      ['외계인 커스텀 & 저장/불러오기', true],
      ['가상 공간 선택 및 드래그 앤 드롭 배치 → ‘내 행성’으로 구현', true],
      ['밤 친구 모드 기본형 & 놀이 미션 → 잠자리 · 밤 모험으로 구현', true],
      ['기본 보호자 설정 및 안전 가이드라인', true],
    ],
  },
  {
    phase: 'Phase 1.5 · 확장 구현',
    sub: '11주차 수정 반영',
    items: [
      ['외계인별 스토리 콘텐츠 (꿈나라 이야기 4편, 결말 15개)', true],
      ['파츠 · 아이템 확대, 성장 4단계, 별 상점', true],
      ['성인 모드 6개 화면, 사운드 · 접근성 설정', true],
    ],
  },
  {
    phase: 'Phase 2 · 향후 확장',
    sub: '계획',
    items: [
      ['사용자 직접 DIY 행성 · 장식 제작', false],
      ['보호자 동반 놀이 모드, 보호자용 이용 리포트', false],
      ['동화 · 자장가 · 소리 콘텐츠 추가, 기기 간 기록 옮기기(내보내기/불러오기)', false],
      ['설치형 앱(PWA)과 오프라인 사용 지원', false],
    ],
  },
]

const PANEL: [string, string, string][] = [
  ['박서윤', 'UX/UI 디자이너', '92'],
  ['김도현', '프론트엔드 개발자', '86'],
  ['이민정', '아동 UX · 교육', '91'],
  ['최준호', '개인정보 · 안전', '89'],
  ['정하린', '서비스 기획', '82'],
]

function Mark({ c }: { c: string }) {
  const map: Record<string, [string, string]> = {
    '●': ['text-moon', '혼자 성공'],
    '▲': ['text-ivory', '안내 후 성공'],
    '✕': ['text-[#ff8fa3]', '실패'],
  }
  const [cls, label] = map[c]
  return (
    <span className={`${cls} text-base`} title={label}>
      <span aria-hidden>{c}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

function Person({ p }: { p: P }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="group grid w-full grid-cols-[1fr_auto] items-center gap-6 py-8 text-left md:grid-cols-[64px_1.2fr_1fr_120px_auto]"
      >
        <span className="hidden font-mono text-xs text-mute-2 md:block">{p.no}</span>
        <span>
          <span className="block text-xl font-semibold tracking-tight text-ink">
            {p.name} <span className="text-base font-normal text-mute">({p.age})</span>
          </span>
          <span className="mt-1 block text-sm text-mute">{p.context}</span>
        </span>
        <span className="hidden text-sm leading-relaxed text-mute md:block">
          {p.device}
          <br />
          <span className="text-mute-2">{p.when} · {p.minutes}분</span>
        </span>
        <span className="hidden text-right md:block">
          <span className="block text-3xl font-semibold tracking-tight text-ivory">{p.sus}</span>
          <span className="text-xs text-mute-2">SUS · {p.grade}</span>
        </span>
        <Plus className={`h-5 w-5 text-mute-2 transition-transform duration-500 group-hover:text-ink ${open ? 'rotate-45' : ''}`} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 pb-12 md:grid-cols-[1.2fr_1fr] md:pl-[64px]">
              <div className="space-y-8">
                <div className="md:hidden">
                  <p className="text-sm text-mute">{p.device} · {p.when} · {p.minutes}분</p>
                  <p className="mt-1 text-sm text-ivory">SUS {p.sus} · {p.grade}</p>
                </div>
                <blockquote className="border-l border-moon/40 pl-5 text-lg leading-relaxed text-ink-soft">“{p.quote}”</blockquote>
                <div>
                  <p className="mb-3 text-xs font-medium tracking-wide text-mute-2">막혔던 점</p>
                  <DotList items={p.blockers} />
                </div>
                <div>
                  <p className="mb-3 text-xs font-medium tracking-wide text-mute-2">개선 제안</p>
                  <DotList items={p.suggestions} />
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-medium tracking-wide text-mute-2">
                  과제 결과 (성공 / 도움 / 실패) · <span className="text-ink-soft">{p.result}</span>
                </p>
                <p className="mb-6 text-sm text-mute">{p.role}</p>
                <p className="mb-4 text-xs font-medium tracking-wide text-mute-2">
                  항목별 만족도 · 평균 {(p.scores.reduce((a, b) => a + b, 0) / 5).toFixed(1)}
                </p>
                <ul className="space-y-3">
                  {p.scores.map((s, i) => (
                    <li key={SCORE_LABELS[i]} className="grid grid-cols-[80px_1fr_28px] items-center gap-3 text-sm">
                      <span className="text-mute">{SCORE_LABELS[i]}</span>
                      <span className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <span className="block h-full rounded-full bg-moon/70" style={{ width: `${(s / 5) * 100}%` }} />
                      </span>
                      <span className="text-right tabular-nums text-ink-soft">{s}/5</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Outcome() {
  return (
    <PageShell
      chapter={chapter}
      lead="구현한 웹의 사용성을 확인하고, 투입한 자원과 성과를 숫자로 정리했습니다. 그리고 다음 단계를 남깁니다."
      toc={[
        { id: 'test', label: '사용성 테스트' },
        { id: 'findings', label: '발견과 개선' },
        { id: 'results', label: '실적' },
        { id: 'budget', label: '예산 · 자원' },
        { id: 'roadmap', label: '로드맵' },
        { id: 'conclusion', label: '기대 효과 · 결론' },
      ]}
    >
      <Section id="test" tone="night" wide>
        <SectionHeader
          eyebrow="Usability Test · 14주차"
          title="다섯 명이 열 개의 과제를 수행했다."
          lead="13주차 기획서의 목표치를 기준으로, 실제 웹(taepi04.github.io/myabiter)에서 과제 10개를 수행하며 소리 내어 생각하기와 사후 SUS 설문을 진행했습니다."
          source="14주차 사용성 테스트 결과 (2026.12.07)"
        />
        <Reveal className="mb-14">
          <div className="rounded-2xl border border-ivory/20 bg-ivory/[0.04] px-6 py-5 text-[0.95rem] leading-relaxed text-ink-soft">
            본 테스트는 실제 참가자가 아닌 <strong className="text-ivory">가상 사용자(페르소나) 5명</strong>을 설정해 진행한
            사용성 테스트이며, 결과 수치는 실측값이 아닙니다.
          </div>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <TableWrap caption="테스트 개요">
              <tbody>
                {UT_OVERVIEW.map(([a, b]) => (
                  <tr key={a}>
                    <td className="w-28 whitespace-nowrap">{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </TableWrap>
            <Reveal className="mt-8">
              <Note>
                <span className="font-semibold text-ink-soft">계획과 달라진 점</span> — 13주차 계획은 어린이 5명 · 보호자 5명 · 성인
                5명이었으나, 어린이 참가자를 모집하기 어려워 보호자 관점을 겸하는 성인 사용자 5명으로 테스트를 진행했습니다.
                어린이 대상 목표치는 이후 별도로 검증합니다.
              </Note>
            </Reveal>
          </div>
          <div>
            <Reveal className="mb-10 grid grid-cols-2 gap-8">
              <Stat value="80.0" label="평균 SUS 점수" sub="평균 68점 기준 · 가상 사용자" />
              <Stat value="25~30" unit="분" label="1인당 테스트 시간" sub="과제 10개 + 인터뷰" />
            </Reveal>
            <Reveal>
              <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
                <table className="data-table min-w-[520px]">
                  <caption className="sr-only">과제별 성공 현황</caption>
                  <thead>
                    <tr>
                      <th>과제</th>
                      {PEOPLE.map((p) => (
                        <th key={p.no} className="!text-center">
                          {p.name}
                        </th>
                      ))}
                      <th className="!text-right">혼자 성공률</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TASKS.map(([t, name, marks]) => {
                      const arr = [...marks]
                      const rate = (arr.filter((m) => m === '●').length / arr.length) * 100
                      return (
                        <tr key={t}>
                          <td className="whitespace-nowrap">
                            <span className="mr-2 font-mono text-xs text-mute-2">{t}</span>
                            {name}
                          </td>
                          {arr.map((m, i) => (
                            <td key={i} className="!text-center">
                              <Mark c={m} />
                            </td>
                          ))}
                          <td className={`!text-right tabular-nums ${rate === 100 ? '!text-ink-soft' : '!text-ivory'}`}>{rate}%</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p className="t-caption mt-4">● 혼자 성공 · ▲ 진행자 안내 후 성공 · ✕ 제한 시간 내 실패</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-24">
          <Reveal className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="t-h3 text-ink">참가자별 결과</h3>
            <Badge tone="ivory">가상 사용자 (페르소나)</Badge>
          </Reveal>
          <div className="border-t border-line">
            {PEOPLE.map((p) => (
              <Person key={p.no} p={p} />
            ))}
          </div>
        </div>
      </Section>

      <Section id="findings" tone="slate">
        <SectionHeader eyebrow="Findings" title="잘 전달된 것과, 다듬어야 할 것." source="14주차 · 4. 공통 발견 사항 · 5. 개선 우선순위" />
        <div className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <p className="mb-5 text-sm font-semibold text-moon">잘 된 점</p>
            <DotList
              items={[
                '외계인 만들기 · 캐릭터 반응에 대한 호감이 5명 모두 높음',
                '잠자리 미션 · 그림자 게임의 의도(“무서운 것의 정체 확인”, “잠자리 습관”)가 잘 전달됨',
                '회원가입 · 광고 · 결제가 없는 점을 안심 요소로 평가',
                '성인 모드의 소리 · 타이머 유지, 페이드아웃이 자연스러움',
              ]}
            />
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mb-5 text-sm font-semibold text-ivory">개선이 필요한 점</p>
            <DotList
              items={[
                '소리 · 오디오: 첫 소리 재생, 무음 상태, 화면 꺼짐 시 정지 (3건)',
                '잠금 · 보상 안내: 잠긴 대화 · 아이템의 해금 조건, 별 모으는 방법 (2건)',
                '용어 · 조작: “모드” 버튼 의미, 이야기 버튼 이름, 타이머 다이얼 (3건)',
                '모바일 드래그: 행성 장식 끌기 중 화면 스크롤 (1건)',
              ]}
            />
          </Reveal>
        </div>
        <div className="mt-20">
          <Reveal className="mb-8">
            <h3 className="t-h3 text-ink">개선 우선순위</h3>
          </Reveal>
          <TableWrap caption="개선 우선순위">
            <thead>
              <tr>
                <th>순위</th>
                <th>개선안</th>
                <th>근거</th>
              </tr>
            </thead>
            <tbody>
              {PRIORITY.map(([a, b, c]) => (
                <tr key={a}>
                  <td className="w-16 !text-ivory">{a}</td>
                  <td className="!text-ink-soft">{b}</td>
                  <td className="whitespace-nowrap">{c}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
      </Section>

      <Section id="results" tone="night">
        <SectionHeader eyebrow="Results" title="지금까지의 실적" source="13주차 기획서 최종 수정안 · 8장" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          <Reveal>
            <Stat value="20" unit="개" label="구현 화면" sub="주소로 구분 (어린이 12 · 성인 6 · 공통 2)" />
          </Reveal>
          <Reveal delay={0.05}>
            <Stat value="5,900" unit="줄" label="코드 규모(약)" sub="JS/JSX 약 4,700 + CSS 약 1,200" />
          </Reveal>
          <Reveal delay={0.1}>
            <Stat value="0" unit="개" label="외부 에셋" sub="그래픽 · 소리 모두 직접 생성" />
          </Reveal>
          <Reveal delay={0.15}>
            <Stat value="0" unit="원" label="월 운영비" sub="GitHub Pages 무료 배포" />
          </Reveal>
        </div>
        <div className="mt-20">
          <TableWrap caption="실적">
            <tbody>
              {[
                ['사용자 조사', '설문 10명 · 15문항, FGI 9명 · 10문항 → 피벗 근거 확보'],
                [
                  '콘텐츠',
                  '외계인 파츠 8개 분류 · 성격 5 · 능력 5, 행성 장식 12 · 하늘 4, 그림자 6 · 밤의 소리 5, 잠자리 미션 5 · 자장가 3 · 동화 4편(결말 15), 성인 사운드 6 · 감정 7',
                ],
                ['시스템', '성장 4단계 · 별 경제 · 상점, 주소 기반 화면 기억, 소리 설정 · 읽어 주기 · 동작 줄이기 대응'],
                ['문서 산출물', '3~13주차 11개 주차 과제 (기획서 7종, 설문 · FGI 보고, IA 구조도 2종, 와이어프레임 15화면, QR 바로가기)'],
                ['아직 못 한 것', '실제 어린이 사용성 테스트 (5장 목표치는 미검증 상태)'],
              ].map(([a, b]) => (
                <tr key={a}>
                  <td className="w-36 whitespace-nowrap">{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <Badge tone="ivory">가상 페르소나 평가 · 7주차</Badge>
            </div>
            <h3 className="t-h3 text-ink">정성 평가 패널 — 평균 88점</h3>
            <p className="t-body mt-4 !text-[0.95rem]">
              기획서를 바탕으로 구성한 가상 전문가 페르소나 평가이며, 실제 외부 전문가 심사 결과가 아닙니다.
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mb-3 text-xs font-medium text-moon">잘 된 점</p>
                <DotList
                  items={['창작 중심의 명확한 차별점', '기능과 사용자 흐름이 유기적으로 연결', 'GPS · 채팅 · 광고 · 결제 배제', 'React 기반 MVP 범위가 구체적']}
                />
              </div>
              <div>
                <p className="mb-3 text-xs font-medium text-ivory">보완할 점</p>
                <DotList items={['실제 어린이 UT 데이터 부족', '드래그 · 저장 · 중복 보상 예외 처리', '접근성 및 기기별 사용성 확인', '보호자 설정과 안내 문구 검증']} />
              </div>
            </div>
          </Reveal>
          <TableWrap caption="정성 평가 패널">
            <thead>
              <tr>
                <th>평가자</th>
                <th>관점</th>
                <th className="!text-right">점수</th>
              </tr>
            </thead>
            <tbody>
              {PANEL.map(([a, b, c]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                  <td className="!text-right !font-semibold !text-ivory">{c}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
      </Section>

      <Section id="budget" tone="deep">
        <SectionHeader
          eyebrow="Budget & Resources"
          title="현금 약 9만 원으로 만든 화면 20개."
          lead="투입 시간, 인건비 환산, 현금 지출, 운영비, 화면당 비용을 숫자로 산정하고 자원별 적정성을 판단했습니다."
          source="13주차 기획서 최종 수정안 · 9장"
        />
        <Reveal className="mb-14">
          <Note>
            아래 금액은 대략적인 추정치입니다. 투입 시간은 주 평균 6시간으로 가정했고, 인건비는 2026년 최저임금 시급 10,320원으로
            환산한 기회비용이며 실제 지출이 아닙니다. AI 도구 비용은 월 약 3만 원(USD 20 수준 구독)으로 잡았습니다.
          </Note>
        </Reveal>

        <div className="mb-20 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          <Reveal>
            <Stat value="9" unit="만 원" label="현금 지출 합계(약)" sub="3~13주차, 11주" />
          </Reveal>
          <Reveal delay={0.05}>
            <Stat value="77.1" unit="만 원" label="총 투입(약)" sub="인건비 환산 포함" />
          </Reveal>
          <Reveal delay={0.1}>
            <Stat value="3.9" unit="만 원" label="화면 1개당 투입(약)" sub="총 투입 ÷ 화면 20개" />
          </Reveal>
          <Reveal delay={0.15}>
            <Stat value="3.3" unit="시간" label="화면 1개당 시간(약)" sub="66시간 ÷ 화면 20개" />
          </Reveal>
        </div>

        <Reveal className="mb-6">
          <h3 className="t-h3 text-ink">9-1. 지금까지 투입된 자원 (3~13주차, 11주)</h3>
        </Reveal>
        <TableWrap caption="투입 자원">
          <thead>
            <tr>
              <th>항목</th>
              <th>산정 근거</th>
              <th className="!text-right">금액</th>
              <th>구분</th>
            </tr>
          </thead>
          <tbody>
            {SPENT.map(([a, b, c, d]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
                <td className="whitespace-nowrap !text-right tabular-nums !text-ink-soft">{c}</td>
                <td>{d}</td>
              </tr>
            ))}
            <tr>
              <td>현금 지출 합계</td>
              <td />
              <td className="!text-right !font-semibold !text-ivory">약 90,000원</td>
              <td />
            </tr>
            <tr>
              <td>인건비 환산 포함 총 투입</td>
              <td />
              <td className="!text-right !font-semibold !text-ivory">약 771,000원</td>
              <td />
            </tr>
          </tbody>
        </TableWrap>

        <Reveal className="mb-6 mt-20">
          <h3 className="t-h3 text-ink">9-2. 다음 단계 예산 (검증 + Phase 2, 12주 계획)</h3>
        </Reveal>
        <TableWrap caption="다음 단계 예산">
          <thead>
            <tr>
              <th>항목</th>
              <th>산정 근거</th>
              <th className="!text-right">금액</th>
            </tr>
          </thead>
          <tbody>
            {NEXT_BUDGET.map(([a, b, c]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
                <td className="whitespace-nowrap !text-right tabular-nums !text-ink-soft">{c}</td>
              </tr>
            ))}
            <tr>
              <td>현금 지출 합계 / 인건비 포함</td>
              <td />
              <td className="whitespace-nowrap !text-right !font-semibold !text-ivory">약 26만 원 / 약 100만 원</td>
            </tr>
          </tbody>
        </TableWrap>

        <Reveal className="mb-6 mt-20">
          <h3 className="t-h3 text-ink">9-3. 자원 적정성 판단</h3>
        </Reveal>
        <TableWrap caption="자원 적정성">
          <thead>
            <tr>
              <th>자원</th>
              <th>현재 투입</th>
              <th>판단 근거</th>
              <th>판단</th>
            </tr>
          </thead>
          <tbody>
            {ADEQUACY.map(([a, b, c, d]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
                <td>{c}</td>
                <td className={`whitespace-nowrap ${d.startsWith('보완 필요') ? '!text-ivory' : '!text-ink-soft'}`}>{d}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <Reveal className="mt-8">
          <Note>적정성 판단은 13주차(2026.11.30) 작성 시점 기준입니다. 이후 14주차에 가상 사용자 5명 대상 테스트가 진행되었습니다.</Note>
        </Reveal>
      </Section>

      <Section id="roadmap" tone="night">
        <SectionHeader eyebrow="Roadmap" title="로드맵 및 구현 현황" source="11주차 기획서 수정본 · 10장" />
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {ROADMAP.map((r, i) => (
            <Reveal key={r.phase} delay={i * 0.06} className="border-t border-line-strong pt-6">
              <p className="text-xs text-mute-2">{r.sub}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{r.phase}</h3>
              <ul className="mt-6 space-y-4">
                {r.items.map(([t, done]) => (
                  <li key={t} className="flex gap-3 text-[0.95rem] leading-relaxed">
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${done ? 'bg-moon' : 'border border-mute-2'}`}
                      aria-hidden
                    />
                    <span className={done ? 'text-ink-soft' : 'text-mute'}>
                      {t}
                      <span className="sr-only">{done ? ' (완료)' : ' (계획)'}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="t-caption mt-10">● 완료 · ○ 향후 계획</p>
      </Section>

      <Section id="conclusion" tone="slate">
        <SectionHeader eyebrow="Impact" title="기대 효과" source="13주차 기획서 최종 수정안 · 10장" />
        <div className="divide-y divide-line border-y border-line">
          {[
            ['어린이', '무서운 그림자와 소리의 정체를 놀이로 확인하고, 매일 같은 순서로 잠자리를 마무리하는 습관 형성'],
            ['보호자', '개인정보 · 광고 걱정 없이 맡길 수 있는 밤 콘텐츠, 아이가 잠든 뒤 자신을 위한 휴식 도구'],
            ['프로젝트', '현금 약 9만 원 · 운영비 0원으로 실제 동작하는 서비스를 만들어, 저비용 AI 바이브 코딩 기획 · 구현 사례 확보'],
          ].map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.05} className="grid gap-2 py-8 md:grid-cols-[200px_1fr] md:gap-12">
              <p className="text-xl font-semibold tracking-tight text-ink">{a}</p>
              <p className="t-body">{b}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-28">
          <PullQuote cite="13주차 기획서 최종 수정안 · 10장 결론">
            아비터의 핵심은 “무서운 밤을 놀이로, 걱정 많은 밤을 쉼으로” 바꾸는 가족용 밤 루틴입니다.
          </PullQuote>
          <Reveal className="mx-auto mt-12 max-w-3xl text-center">
            <p className="t-body">
              복잡한 SF 위치 기반 관측 앱에서 출발해, 어린이의 창작과 정서적 안정을 중심으로 재설계한 뒤, 실제 구현 단계에서
              어린이와 어른이 함께 쓰는 밤의 힐링 웹 서비스로 완성되었습니다. 약 77만 원(현금 약 9만 원) 규모의 자원으로 화면
              20개 서비스를 구현했으며, 다음 단계는 사용성 테스트로 목표치를 실제로 확인하는 것입니다.
            </p>
          </Reveal>
          <div className="mt-10 flex justify-center">
            <SourceTag>11주차 12장 · 13주차 10장 결론</SourceTag>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}
