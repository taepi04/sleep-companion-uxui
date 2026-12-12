import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { PageShell } from '../components/PageShell'
import { Badge, DotList, Note, PullQuote, Reveal, Section, SectionHeader, Stat, TableWrap } from '../components/ui'
import { CHAPTERS } from '../lib/router'

const chapter = CHAPTERS[1]

/* ── 5주차 설문 데이터 (응답 10명) ── */
type Rating = { kind: 'rating'; q: string; title: string; dist: number[]; avg: string; low: string; high: string }
type Choice = { kind: 'choice'; q: string; title: string; options: { label: string; n: number }[] }
type Item = Rating | Choice

const GROUPS: { name: string; items: Item[] }[] = [
  {
    name: '응답자 정보',
    items: [
      {
        kind: 'choice',
        q: 'Q1',
        title: '연령대',
        options: [
          { label: '10대', n: 1 },
          { label: '20대', n: 9 },
          { label: '30대', n: 0 },
          { label: '40대', n: 0 },
          { label: '50대 이상', n: 0 },
        ],
      },
    ],
  },
  {
    name: '기획 배경 및 서비스 컨셉',
    items: [
      {
        kind: 'rating',
        q: 'Q2',
        title: '우주 · SF · 오컬트 · 이상 현상 콘텐츠에 대한 관심도',
        dist: [1, 2, 0, 1, 6],
        avg: '3.9',
        low: '전혀 관심 없음',
        high: '매우 관심 있음',
      },
      {
        kind: 'rating',
        q: 'Q3',
        title: 'GIS 기반 이상 현상 제보 · 추적 컨셉의 매력도',
        dist: [1, 1, 1, 3, 4],
        avg: '3.8',
        low: '전혀 매력적이지 않음',
        high: '매우 매력적임',
      },
    ],
  },
  {
    name: '핵심 기능 및 사용성 평가',
    items: [
      {
        kind: 'choice',
        q: 'Q4',
        title: '가장 기대되는 기능',
        options: [
          { label: '실시간 3D 지형 트래킹 & 목격 제보', n: 7 },
          { label: 'SF 그래픽 관측 기록 캡처', n: 1 },
          { label: '2D/3D 이원화 파동 시각화', n: 0 },
          { label: '가상 SF 교신 미션 (수신 주파수를 맞추는 패턴 해독 미니 게임)', n: 2 },
        ],
      },
      {
        kind: 'choice',
        q: 'Q5',
        title: '오프라인 동기화 플로우의 유용성',
        options: [
          { label: '매우 유용함', n: 5 },
          { label: '유용함', n: 5 },
          { label: '보통임', n: 0 },
          { label: '유용하지 않음', n: 0 },
          { label: '전혀 유용하지 않음', n: 0 },
        ],
      },
      {
        kind: 'choice',
        q: 'Q6',
        title: 'SF 그래픽 연출용 필터로 기록하는 방식',
        options: [
          { label: '전문적인 몰입감을 높여 주어 긍정적임', n: 5 },
          { label: '실제 측정이 안 되므로 아쉬움', n: 2 },
          { label: '가공된 사진이라 제보의 신뢰도를 떨어뜨릴 것 같음', n: 3 },
          { label: '기타', n: 0 },
        ],
      },
      {
        kind: 'rating',
        q: 'Q7',
        title: '2D/3D 전환 토글 UI의 데이터 확인 도움 정도',
        dist: [0, 0, 2, 3, 5],
        avg: '4.3',
        low: '전혀 도움이 안 됨',
        high: '매우 도움이 됨',
      },
      {
        kind: 'choice',
        q: 'Q8',
        title: '교신 미션이 재방문에 주는 영향',
        options: [
          { label: '매우 긍정적인 영향을 줌', n: 3 },
          { label: '약간의 재미 요소가 됨', n: 6 },
          { label: '별로 영향을 주지 않음', n: 1 },
          { label: '앱의 본래 목적을 방해할 것 같음', n: 0 },
        ],
      },
    ],
  },
  {
    name: '제보 신뢰성 및 검증 시스템',
    items: [
      {
        kind: 'rating',
        q: 'Q9',
        title: '크라우드 검증 시스템의 허위 제보 방지 효과',
        dist: [0, 0, 0, 5, 5],
        avg: '4.5',
        low: '전혀 효과 없음',
        high: '매우 효과적임',
      },
      {
        kind: 'choice',
        q: 'Q10',
        title: '3단계 검증 등급 색상 레이블의 직관성',
        options: [
          { label: '매우 직관적이고 이해하기 쉬움', n: 9 },
          { label: '보통임', n: 1 },
          { label: '단계 기준이나 레이블이 혼란스러움', n: 0 },
        ],
      },
      {
        kind: 'rating',
        q: 'Q11',
        title: '외부 API(항공 경로 · 기상) 대조 검증에 대한 신뢰',
        dist: [0, 0, 2, 5, 3],
        avg: '4.1',
        low: '전혀 신뢰하지 않음',
        high: '매우 신뢰함',
      },
    ],
  },
  {
    name: '디자인 가이드',
    items: [
      {
        kind: 'choice',
        q: 'Q12',
        title: '다크 모드 / 주간 고대비 라이트 모드 전환',
        options: [
          { label: '야외 시인성을 보장해 주어 매우 실용적임', n: 7 },
          { label: '다크 모드 하나로만 제공해도 충분함', n: 2 },
          { label: '큰 필요성을 느끼지 못함', n: 1 },
        ],
      },
      {
        kind: 'rating',
        q: 'Q13',
        title: '하단 퀵 내비게이션 5개 탭의 직관성',
        dist: [0, 0, 1, 3, 6],
        avg: '4.5',
        low: '매우 복잡하고 비직관적임',
        high: '매우 명확하고 직관적임',
      },
      {
        kind: 'rating',
        q: 'Q14',
        title: 'Clean View ON/OFF 토글의 복잡함 해소 효과',
        dist: [0, 0, 0, 5, 5],
        avg: '4.5',
        low: '전혀 도움이 안 됨',
        high: '매우 도움이 됨',
      },
    ],
  },
]

const FGI: { q: string; title: string; summary: string; quotes: [string, string][] }[] = [
  {
    q: 'Q1',
    title: '컨셉의 첫인상과 사용 의향',
    summary:
      '9명 모두 ‘신선하다 · 호기심이 생긴다’며 출시 시 설치 의향을 밝힘. 다만 주변 제보가 적으면 금방 흥미가 식을 수 있다는 우려가 반복됨.',
    quotes: [
      ['P2', '주변 지역 제보 데이터가 적으면 금방 질릴 위험이 있다. 지속적 사용을 위해서는 글로벌 이슈 피드나 탐사 관련 읽을거리가 꾸준히 업데이트되어야 한다.'],
      ['P8', '처음에는 호기심으로 다운로드해 사용할 것 같고, 새로운 제보가 꾸준히 올라오고 정보가 신뢰할 만하다면 지속적으로 이용할 의향이 있습니다.'],
    ],
  },
  {
    q: 'Q2',
    title: '직접 제보하게 만드는 보상 · 재미 · 편의성',
    summary: '즉시 실행 · 1초 촬영 같은 빠른 제보 UX와, 금전 보상보다 등급 · 뱃지 같은 게이밍 리워드가 공통적으로 제시됨.',
    quotes: [
      ['P3', '앱 실행 즉시 1~2초 만에 촬영과 위치 잡기가 끝나는 퀵 카메라 화면이 가장 중요해 보였다.'],
      ['P7', '위치 데이터 자동 입력으로 클릭 횟수를 최소화하는 간편 제보 UI와, 내 제보가 지도에 실시간 업데이트되는 명예감이 핵심일 것 같음.'],
    ],
  },
  {
    q: 'Q3',
    title: '오프라인 동기화 방식',
    summary: '대부분 매우 실용적이라고 평가. 전송 여부 불안을 줄이기 위한 임시 저장 · 전송 대기 상태 안내가 필요하다는 의견.',
    quotes: [
      ['P3', '제보 전송 여부에 대한 불안감을 없애기 위해 ‘임시 저장 완료 및 전파 복구 시 자동 전송’이라는 명확한 안내 팝업과 업로드 대기 상태 확인 메뉴가 제공되어야 한다.'],
      ['P9', '상단바에 ‘전송 대기 중 1건’ 인디케이터만 보여 주면 답답하지 않을 거 같다.'],
    ],
  },
  {
    q: 'Q4',
    title: 'SF 그래픽 필터 — 재미인가, 신뢰도 하락인가',
    summary: '촬영 재미와 몰입감은 높이지만, 피사체를 가리면 합성처럼 보여 신뢰도가 떨어질 수 있음 → 원본/필터 전환 · 원본 보관 제안.',
    quotes: [
      ['P1', '그래픽 효과가 너무 과해서 원본 형체를 가려 버리면 가짜 합성 사진처럼 보여서 제보글의 신뢰도가 떨어질 위험도 있어 보입니다.'],
      ['P4', '‘원본 촬영본’과 ‘스펙트럼 필터 적용본’이 슬라이드 형태로 동시에 저장 · 제출되는 이원화 캡처 방식이 적용되어야 신뢰성 논란을 막을 수 있다고 생각했다.'],
    ],
  },
  {
    q: 'Q5',
    title: '3D 파동 연출과 2D 평면 그래프',
    summary: '둘러보기 · 공유 · 몰입에는 3D, 정확한 수치 확인에는 2D — 목적에 따라 병행하자는 의견이 다수.',
    quotes: [
      ['P5', '앱을 둘러보거나 SF 분위기를 즐길 때는 시각적 만족도가 높은 3D 입체 파동 모드를, 수치나 텍스트를 정밀하게 확인할 때는 2D 평면 그래프 모드가 유용할 것.'],
      ['P8', '두 모드를 자유롭게 전환할 수 있다면 사용 목적에 따라 편리하게 이용할 수 있을 것 같습니다.'],
    ],
  },
  {
    q: 'Q6',
    title: '주파수 맞추기 미니 게임(교신 미션)',
    summary: '재방문 유도에 긍정적. 단, 게임이 길어지면 주객전도 → 보상(필터 · 칭호)을 본 기능과 연동해야 한다는 의견.',
    quotes: [
      ['P4', '일상적 접속을 유도하는 긍정적 요소이나, 미니 게임이 너무 길어지면 주객전도가 될 수 있다.'],
      ['P2', '미니 게임 성공 시 신규 카메라 필터를 해금해 주거나 탐사 포인트를 지급하는 등 메인 기능과 리워드를 유기적으로 연동해야 본 목적을 해치지 않는다.'],
    ],
  },
  {
    q: 'Q7',
    title: 'Level 3 검증 레이블에 대한 신뢰',
    summary: '외부 데이터 1차 필터링 덕분에 높은 신뢰. 단 ‘외계 물체 확정’이 아닌 ‘오인 현상 제거’로 표현해야 한다는 지적.',
    quotes: [
      ['P4', '‘외계 물체 확정’이 아닌 ‘1차 오인 현상 제거 완료’라는 의미가 유저들에게 직관적으로 전달되어야 오해가 없을 것이다.'],
      ['P8', '어떤 기준으로 검증되었는지와 확인된 정보가 무엇인지 함께 제공하면 더욱 신뢰할 수 있을 것 같습니다.'],
    ],
  },
  {
    q: 'Q8',
    title: 'HUD 화면과 Clean View 모드',
    summary: '정보 탐색 · 이동 중에는 Clean View, 현장 촬영 · 감성 체험 시에만 HUD를 쓰겠다는 응답이 대부분.',
    quotes: [
      ['P1', '장시간 글을 읽기엔 눈이 쉽게 피로해지니까 시야가 확보되는 Clean View ON(장식 끄기 모드)을 주로 켜 둘 것 같아요.'],
      ['P5', '실제 현장에서 AR 카메라로 제보하거나 스캔할 때만 분위기를 내기 위해 HUD 모드로 스위칭하면 좋을 것 같음.'],
    ],
  },
  {
    q: 'Q9',
    title: '다크 모드와 고대비 라이트 모드',
    summary: '9명 모두 야외 가독성 측면에서 유용 · 필수라고 평가.',
    quotes: [
      ['P1', '한낮 야외나 햇빛 아래에서는 빛 반사 때문에 어두운 화면이 거의 안 보이거든요.'],
      ['P8', '주변 환경에 따라 모드를 쉽게 전환할 수 있다면 실제 사용 편의성이 높아질 것 같습니다.'],
    ],
  },
  {
    q: 'Q10',
    title: '꾸준한 서비스가 되기 위해 필요한 것',
    summary: '초기 데이터 부족을 메우는 글로벌 이슈 피드, 주변 제보 알림, 함께 분석하는 커뮤니티 기능이 주로 제안됨.',
    quotes: [
      ['P1', '메인 화면에 ‘전 세계 이슈 탐사 피드’나 ‘유명 미확인 사건 핫스팟 모아보기’ 같은 둘러보기 콘텐츠가 기본 배치되면 좋을 것 같아요.'],
      ['P4', '‘지역별 관측 소모임’과 ‘공동 분석 스레드’ 커뮤니티 기능이 강화되어야 집단지성 탐사 플랫폼으로 자리 잡을 수 있을 것이다.'],
    ],
  },
]

const EVOLUTION: [string, string, string, string][] = [
  ['주요 목적', '미확인 현상 탐색 · 검증', '창작, 공간 꾸미기, 정서 안정', '어린이의 밤 공포 완화 + 성인의 잠들기 전 휴식'],
  ['핵심 기능', 'GPS/3D 트래킹, 신호 교신', '외계인 커스텀, 지도 배치, 밤 친구 모드', '외계인 제작 · 대화 · 성장, 행성, 밤 모험, 잠자리 / 성인 6개 기능'],
  ['공간 / UI', '실제 위성 · 3D 지형 지도', '가상 테마 지도', '나만의 행성 + 성인 모드 달빛 숲 · 호수 풍경'],
  ['미션 구조', '교신 · 제보 미션', '별 찾기, 패턴 맞추기', '그림자 · 소리 맞히기, 잠자리 미션, 선택형 동화 (실패 감점 없음)'],
  ['안전 / 개인정보', '실시간 위치, 사용자 간 공유', '위치 최소화, 공개 채팅 배제', '회원가입 · 서버 저장 없음, localStorage만 사용'],
]

const TIMELINE: { w: string; title: string; d: string; date?: string }[] = [
  { w: '3주차', title: '테마 설정', d: '디자인 방향 · 컬러 · 그래픽 · UI 원칙과 바이브 코딩 실행 지침' },
  { w: '4주차', title: '기획서 — 관측에서 창작으로', d: '서비스 정의와 전략적 피벗, 핵심 기능, 안전 가이드라인' },
  { w: '5주차', title: '설문조사 · FGI 인터뷰', d: '초기 SF 탐사 컨셉 검증 — 설문 10명 · FGI 9명' },
  { w: '6주차', title: '기획서 상세본 · 요약본', d: '5대 핵심 기능과 사용자 흐름, 기존 vs 수정 기획 비교', date: '2026.09.28' },
  { w: '7주차', title: 'UX/UI & 바이브 코딩 기획서', d: 'Build Spec, 데이터 구조, 4단계 로드맵, 북극성 지표' },
  { w: '8주차', title: '기능별 세부 구현 계획서', d: '전역 상태, 모듈 01–05 명세, 새로고침(F5) 검증 체크리스트' },
  { w: '9주차', title: 'IA 구조도 (MVP)', d: '5개 핵심 탭 기준 정보 구조' },
  { w: '10주차', title: '수정 IA · 와이어프레임', d: '구현된 웹 기준 — 어린이 7개 · 성인 6개 메뉴, 모바일 15화면' },
  { w: '11주차', title: '기획서 수정본', d: '듀얼 모드 확장과 구현 결과를 반영한 기획서', date: '2026.11.20' },
  { w: '12주차', title: 'QR 바로가기', d: '실제 서비스로 바로 연결되는 QR 코드', date: '2026.11.23' },
  { w: '13주차', title: '기획서 최종 수정안', d: '핵심 → 구조 → 정의 → 필요성 → 목표 → 내용 → 방법 → 실적 → 예산', date: '2026.11.30' },
  { w: '14주차', title: '사용성 테스트 결과', d: '가상 사용자 5명 · 테스트 2026.12.01 ~ 12.04', date: '2026.12.07' },
]

function RatingBars({ item }: { item: Rating }) {
  const max = Math.max(...item.dist)
  return (
    <div>
      <div className="flex h-24 items-end gap-2" role="img" aria-label={`1점부터 5점까지 응답 수: ${item.dist.join(', ')}명, 평균 ${item.avg}점`}>
        {item.dist.map((n, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-[0.7rem] text-mute-2">{n}</span>
            <motion.div
              className={`w-full rounded-t-md ${i === 4 ? 'bg-moon/70' : 'bg-white/15'}`}
              initial={{ height: 0 }}
              whileInView={{ height: `${Math.max((n / max) * 64, n ? 4 : 1)}px` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between border-t border-line pt-2 text-[0.7rem] text-mute-2">
        <span>1 · {item.low}</span>
        <span>5 · {item.high}</span>
      </div>
    </div>
  )
}

function ChoiceBars({ item }: { item: Choice }) {
  const total = item.options.reduce((s, o) => s + o.n, 0)
  return (
    <ul className="space-y-3">
      {item.options.map((o) => {
        const pct = Math.round((o.n / total) * 100)
        return (
          <li key={o.label}>
            <div className="mb-1.5 flex justify-between gap-4 text-sm">
              <span className={o.n ? 'text-ink-soft' : 'text-mute-2'}>{o.label}</span>
              <span className="shrink-0 tabular-nums text-mute">
                {o.n}명 · {pct}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-moon/70"
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function FgiItem({ item }: { item: (typeof FGI)[number] }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="group grid w-full grid-cols-[48px_1fr_auto] items-start gap-4 py-7 text-left md:grid-cols-[72px_1fr_auto]"
      >
        <span className="pt-1 font-mono text-xs text-mute-2">{item.q}</span>
        <span>
          <span className="block text-lg font-semibold tracking-tight text-ink md:text-xl">{item.title}</span>
          <span className="mt-2 block text-[0.95rem] leading-relaxed text-mute">{item.summary}</span>
        </span>
        <Plus
          className={`mt-1.5 h-5 w-5 text-mute-2 transition-transform duration-500 group-hover:text-ink ${open ? 'rotate-45' : ''}`}
          aria-hidden
        />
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
            <div className="grid gap-6 pb-9 md:grid-cols-2 md:pl-[88px]">
              {item.quotes.map(([p, t]) => (
                <blockquote key={p} className="border-l border-moon/40 pl-5 text-[0.95rem] leading-relaxed text-ink-soft">
                  “{t}”<footer className="mt-2 text-xs text-mute-2">참여자 {p}</footer>
                </blockquote>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Research() {
  return (
    <PageShell
      chapter={chapter}
      lead="초기 SF 탐사 앱 컨셉을 설문과 FGI로 검증했고, 그 목소리를 따라 어린이 창작 앱으로, 다시 가족의 밤 루틴 서비스로 방향을 바꿨습니다."
      toc={[
        { id: 'survey', label: '설문조사' },
        { id: 'fgi', label: 'FGI 인터뷰' },
        { id: 'insight', label: '시사점' },
        { id: 'pivot', label: '기획의 변화' },
        { id: 'timeline', label: '주차별 흐름' },
      ]}
    >
      <Section id="survey" tone="night">
        <SectionHeader
          eyebrow="Survey · 5주차"
          title="초기 컨셉을 사용자에게 묻다."
          lead="UFO · 이상 현상을 실시간 GIS 지도로 제보 · 추적하는 초기 아비터 컨셉의 매력도, 핵심 기능의 유용성, 신뢰성 정책, 디자인 가이드를 검증했습니다."
          source="5주차 기획 설문조사 · FGI 인터뷰 결과"
        />
        <Reveal className="mb-16 flex flex-wrap gap-x-10 gap-y-3 text-sm text-mute">
          <span>
            <span className="text-mute-2">방법</span> · Google 설문지 (설문 15문항 · FGI 10문항)
          </span>
          <span>
            <span className="text-mute-2">응답</span> · 설문 10명 · FGI 9명
          </span>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          <Reveal>
            <Stat value="3.8" unit="/ 5" label="컨셉 매력도" sub="Q3 평균" />
          </Reveal>
          <Reveal delay={0.05}>
            <Stat value="4.3" unit="/ 5" label="2D/3D 전환 UI" sub="Q7 평균" />
          </Reveal>
          <Reveal delay={0.1}>
            <Stat value="4.5" unit="/ 5" label="하단 탭 직관성" sub="Q13 평균" />
          </Reveal>
          <Reveal delay={0.15}>
            <Stat value="4.5" unit="/ 5" label="Clean View 도움" sub="Q14 평균" />
          </Reveal>
        </div>

        <div className="mt-24 space-y-20">
          {GROUPS.map((g) => (
            <div key={g.name}>
              <Reveal>
                <h3 className="mb-8 border-b border-line-strong pb-4 text-sm font-semibold tracking-wide text-ink-soft">{g.name}</h3>
              </Reveal>
              <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
                {g.items.map((it) => (
                  <Reveal key={it.q}>
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <p className="text-[1.02rem] font-medium leading-snug text-ink">
                        <span className="mr-2 font-mono text-xs text-mute-2">{it.q}</span>
                        {it.title}
                      </p>
                      {it.kind === 'rating' && (
                        <span className="shrink-0 text-2xl font-semibold tracking-tight text-ivory">{it.avg}</span>
                      )}
                    </div>
                    {it.kind === 'rating' ? <RatingBars item={it} /> : <ChoiceBars item={it} />}
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <Reveal>
            <h3 className="mb-8 border-b border-line-strong pb-4 text-sm font-semibold tracking-wide text-ink-soft">
              Q15 · 서비스 완성도를 높이기 위한 자유 의견
            </h3>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <p className="text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-snug tracking-[-0.03em] text-ivory">
                “외계인 꾸미기가 있으면 좋겠어요.”
              </p>
              <p className="mt-3 text-sm text-mute-2">응답 1</p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-snug tracking-[-0.03em] text-ivory">
                “외계인이나 UFO의 확실한 그래픽이 있다면 더 재미를 느낄 거 같음.”
              </p>
              <p className="mt-3 text-sm text-mute-2">응답 4</p>
            </Reveal>
          </div>
          <Reveal className="mt-10">
            <Note>나머지 8명은 의견을 남기지 않았습니다. 이 두 의견이 외계인 커스터마이징 중심으로 방향을 바꾸는 근거가 되었습니다.</Note>
          </Reveal>
        </div>
      </Section>

      <Section id="fgi" tone="slate">
        <SectionHeader
          eyebrow="Focus Group Interview"
          title="아홉 명의 목소리, 열 개의 질문."
          lead="설문에서 확인한 내용을 더 깊이 듣기 위해 10개의 서술형 질문으로 FGI를 진행했습니다. 질문을 열면 대표 답변을 볼 수 있습니다."
          source="5주차 · FGI 인터뷰 (참여자 P1–P9)"
        />
        <div className="border-t border-line">
          {FGI.map((f) => (
            <FgiItem key={f.q} item={f} />
          ))}
        </div>
      </Section>

      <Section id="insight" tone="night">
        <SectionHeader eyebrow="Insight" title="조사에서 얻은 핵심 시사점" source="5주차 · 1. 조사 개요 및 핵심 시사점" />
        <Reveal>
          <DotList
            className="max-w-3xl"
            items={[
              '컨셉 자체에는 호기심과 다운로드 의향이 높았지만, 관심도(Q2)와 매력도(Q3)는 응답자에 따라 1점부터 5점까지 편차가 컸다.',
              '오프라인 동기화, 고대비 라이트 모드, Clean View처럼 사용 편의를 높이는 기능은 설문과 FGI 모두에서 높은 평가를 받았다.',
              'SF 그래픽 필터는 재미를 높이지만 제보 신뢰도를 떨어뜨릴 수 있다는 의견이 함께 나왔다.',
              '자유 의견의 외계인 꾸미기 · 그래픽 요구가 이후 6주차 기획에서 외계인 커스터마이징 중심의 어린이 창작 앱으로 방향을 바꾸는 근거가 되었다.',
            ]}
          />
        </Reveal>
      </Section>

      <Section id="pivot" tone="deep">
        <SectionHeader
          eyebrow="Strategic Pivot"
          title="기획의 중심을 옮기다."
          lead="관측과 검증 중심의 복잡한 기능은 어린이 접근성이 낮았습니다. 기획은 ‘관측’에서 ‘창작 및 정서 지원’으로, 구현 단계에서는 ‘밤’이 어린이만의 문제가 아니라는 점에 주목해 어른까지 넓어졌습니다."
          source="4주차 · 6주차 · 11주차 기획서"
        />
        <TableWrap caption="기획 변천 비교">
          <thead>
            <tr>
              <th>구분</th>
              <th>초기 기획 (SF 탐사 앱)</th>
              <th>1차 수정 (어린이 앱)</th>
              <th className="!text-lavender">최종 구현 (듀얼 모드 웹)</th>
            </tr>
          </thead>
          <tbody>
            {EVOLUTION.map(([k, a, b, c]) => (
              <tr key={k}>
                <td className="whitespace-nowrap">{k}</td>
                <td>{a}</td>
                <td>{b}</td>
                <td className="!text-ink-soft">{c}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>

        <div className="mt-24 grid gap-14 md:grid-cols-2">
          <Reveal>
            <p className="t-eyebrow mb-4">1차 수정 · 6주차</p>
            <h3 className="t-h3 text-ink">폐기가 아닌 재해석</h3>
            <p className="t-body mt-4">
              SF 탐사라는 아비터의 정체성을 어린이 눈높이에 맞게 재해석했습니다.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                ['레이더와 지도', '외계인 친구들이 살아가는 우주 세계를 표현하는 요소'],
                ['교신 미션', '캐릭터와 함께하는 패턴 맞추기, 별 찾기 놀이'],
                ['주야간 모드', '밤 친구 모드와 밝은 꾸미기 모드'],
              ].map(([a, b]) => (
                <li key={a} className="grid grid-cols-[110px_1fr] gap-4 border-t border-line pt-4 text-[0.95rem]">
                  <span className="text-mute-2">기존의 {a}</span>
                  <span className="text-ink-soft">→ {b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="t-eyebrow mb-4">2차 수정 · 구현 단계</p>
            <h3 className="t-h3 text-ink">밤은 어린이만의 문제가 아니다</h3>
            <p className="t-body mt-4">
              실제 웹으로 만들면서, 잠들기 전 불안과 생각이 많은 성인도 같은 외계인 친구와 함께 쉴 수 있도록 성인
              모드(Midnight Sanctuary)를 추가해 어린이와 어른이 함께 쓰는 밤의 힐링 서비스로 넓혔습니다.
            </p>
            <p className="t-body mt-4">
              4~7세도 혼자 쓸 수 있도록 큰 버튼, 글 읽어주기, 실패해도 감점 없는 구조를 기본 원칙으로 정했습니다.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section id="timeline" tone="night">
        <SectionHeader eyebrow="Process" title="3주차부터 14주차까지." source="주차별 과제 모음 목차" />
        <ol className="relative border-l border-line-strong pl-8 md:pl-12">
          {TIMELINE.map((t, i) => (
            <Reveal as="li" key={t.w} delay={Math.min(i * 0.03, 0.2)} className="relative pb-12 last:pb-0">
              <span
                className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full md:-left-[53px] ${
                  i >= 8 ? 'bg-lavender' : 'bg-mute-2'
                }`}
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-xs text-mute-2">{t.w}</span>
                {t.date && <Badge>{t.date}</Badge>}
              </div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{t.title}</h3>
              <p className="mt-1.5 text-[0.95rem] text-mute">{t.d}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-20">
          <PullQuote>
            “설문 의견은 기획 개선의 근거로 쓰되, 실제 사용성이나 정서적 효과에 대한 결론은 테스트 결과로 따로 확인한다.”
          </PullQuote>
          <p className="t-caption mt-4 text-center">6주차 기획서 상세본 · 8-2 향후 평가 항목</p>
        </div>
      </Section>
    </PageShell>
  )
}
