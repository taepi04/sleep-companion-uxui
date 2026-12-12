import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Alien } from '../components/Alien'
import { Figure } from '../components/Figure'
import { PageShell } from '../components/PageShell'
import { Badge, DotList, Note, Reveal, Section, SectionHeader, SourceTag, TableWrap } from '../components/ui'
import { CHAPTERS } from '../lib/router'

const chapter = CHAPTERS[4]

const MOODS = ['신비로움', '따뜻함', '창의성', '편안함', '발견의 즐거움']

const ROLES: [string, string][] = [
  ['메인 배경', '짙은 미드나이트 네이비와 딥 퍼플로 우주 공간을 표현'],
  ['주요 강조색', '별빛 시안, 라벤더, 은은한 핑크, 밝은 보라색'],
  ['성공 · 발견', '따뜻한 골드와 부드러운 민트 계열로 미션 완료, 새로운 발견, 수집 보상을 표현'],
  ['기본 텍스트', '밝은 화이트와 연한 라벤더로 어두운 배경에서도 읽기 쉽게 구성'],
  ['보조 패널', '반투명 네이비, 푸른빛이 도는 보라색 패널로 화면에 깊이감 부여'],
]

type Sw = { hex: string; name?: string }
function Swatches({ label, items }: { label: string; items: Sw[] }) {
  return (
    <div>
      <p className="mb-3 text-xs font-medium tracking-wide text-faint">{label}</p>
      <div className="flex flex-wrap gap-4">
        {items.map((s) => (
          <div key={s.hex} className="w-[88px]">
            <div className="h-14 rounded-xl border border-line-strong" style={{ background: s.hex }} aria-hidden />
            <p className="mt-2 font-mono text-[0.72rem] uppercase text-body">{s.hex}</p>
            {s.name && <p className="text-[0.72rem] leading-snug text-faint">{s.name}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

const WF_GROUPS: { id: string; label: string; items: { img: string; name: string; hash: string; d: string }[] }[] = [
  {
    id: 'common',
    label: '진입 · 공통',
    items: [
      { img: 'mode', name: '모드 고르기', hash: '#mode', d: '어린이 / 성인 모드 카드 선택' },
      { img: 'common-topbar', name: '상단 바 · 소리 설정', hash: '공통', d: '🏠 · 모드 바꾸기 · 🔊 설정, 보호자 안내' },
    ],
  },
  {
    id: 'kids',
    label: '어린이 모드',
    items: [
      { img: 'kids-home', name: '🏠 홈', hash: '#home', d: '외계인 · 게임 시작 · 바로가기' },
      { img: 'kids-create', name: '🎨 만들기', hash: '#create', d: '미리보기 + 5개 탭, 깜짝 변신 · 완성' },
      { img: 'kids-alien', name: '👽 내 친구', hash: '#alien', d: '대화 6가지, 능력, 성장 단계' },
      { img: 'kids-planet', name: '🪐 내 행성', hash: '#planet', d: '캔버스, 편집 도구, 장식 상자' },
      { img: 'kids-adventure', name: '🔦 밤 모험', hash: '#adventure', d: '그림자 게임 · 꾸미기 · 소리 탐험' },
      { img: 'kids-bedtime', name: '🌙 잠자리', hash: '#bedtime', d: '미션 진행도, 자장가, 이야기' },
      { img: 'kids-collection', name: '🎁 보물함', hash: '#collection', d: '별 · 통계 · 상점 · 그림자 도감' },
    ],
  },
  {
    id: 'adult',
    label: '성인 모드',
    items: [
      { img: 'adult-home', name: '밤 공간', hash: '#a-home', d: '풍경, 마음 체크인, 상태 타일' },
      { img: 'adult-talk', name: '대화', hash: '#a-talk', d: '공감 답변, 추천 문장, 위기 안내' },
      { img: 'adult-sound', name: '사운드스케이프', hash: '#a-sound', d: '원형 플레이어, 소리 6종, 자동 끄기' },
      { img: 'adult-mind', name: '생각 비우기', hash: '#a-mind', d: '생각 → 별, 4-4-6 숨 고르기' },
      { img: 'adult-journal', name: '감정 기록', hash: '#a-journal', d: '감정 색 · 강도 · 태그, 7일 막대' },
      { img: 'adult-timer', name: '수면 타이머', hash: '#a-timer', d: '원형 타이머, 잠드는 · 일어나는 시간' },
    ],
  },
]

function WireframeGallery() {
  const [tab, setTab] = useState('kids')
  const group = WF_GROUPS.find((g) => g.id === tab)!
  return (
    <div>
      <div role="tablist" aria-label="와이어프레임 분류" className="mb-12 flex flex-wrap gap-2">
        {WF_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            id={`wf-tab-${g.id}`}
            aria-selected={tab === g.id}
            aria-controls="wf-panel"
            onClick={() => setTab(g.id)}
            className="chip !px-5 !py-2 !text-sm"
          >
            {g.label}
            <span className="ml-1.5 text-xs opacity-60">{g.items.length}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          id="wf-panel"
          role="tabpanel"
          aria-labelledby={`wf-tab-${tab}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {group.items.map((w) => (
            <div key={w.img}>
              <Figure
                src={`images/wireframes/${w.img}.webp`}
                alt={`${w.name} 와이어프레임`}
                width={700}
                height={1450}
                frame="none"
                imgClassName="!rounded-[20px]"
              />
              <p className="mt-4 font-semibold tracking-tight text-heading">{w.name}</p>
              <p className="mt-0.5 font-mono text-xs text-soft-blue">{w.hash}</p>
              <p className="mt-1.5 text-sm leading-snug text-muted">{w.d}</p>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const TECH: [string, string][] = [
  ['프론트엔드', 'React 18 + Vite 5, 단일 페이지 앱'],
  ['화면 전환', '주소 해시 라우팅 (#home, #a-timer 등) — GitHub Pages에서도 새로고침 시 화면 유지'],
  [
    '상태 · 저장',
    'React Context(GameContext)로 외계인 · 별 · 성장 · 행성 · 진행 기록 · 설정 관리, localStorage 자동 저장. 사운드 · 타이머는 별도 저장소(nightStore)로 화면 이동에도 유지',
  ],
  ['그래픽 · 사운드', 'SVG 외계인 파츠 조합 · 표정 · 성장 효과 · 눈 따라보기, Web Audio API 효과음 · 배경음 · 자연음 · 자장가, 브라우저 음성으로 읽어 주기'],
  ['배포', 'GitHub Actions 자동 배포 → taepi04.github.io/myabiter (main 브랜치 push마다 갱신)'],
  ['반응형', '모바일 · 태블릿 · PC 대응, 노치 영역(viewport-fit=cover) 대응'],
]

export default function Design() {
  return (
    <PageShell
      chapter={chapter}
      lead="3주차에 정한 테마 설정서를 기준으로 디자인 토큰을 고정하고, 구현 단계에서 어린이 · 성인 두 테마로 정리했습니다."
      toc={[
        { id: 'direction', label: '디자인 방향' },
        { id: 'color', label: '컬러 시스템' },
        { id: 'graphic', label: '캐릭터 · 그래픽' },
        { id: 'interaction', label: '레이아웃 · 인터랙션' },
        { id: 'wireframe', label: '와이어프레임' },
        { id: 'tech', label: '기술 구현' },
      ]}
    >
      <Section id="direction" tone="night">
        <SectionHeader
          eyebrow="Direction"
          title="언제든 안심하고 돌아올 수 있는 상상의 세계."
          lead="우주를 배경으로 하지만 차갑거나 어둡고 무서운 분위기가 아니라, 어린이가 언제든 안심하고 돌아올 수 있는 친근하고 포근한 상상의 세계를 만듭니다."
          source="3주차 테마 및 디자인 시스템 설정서 · 1장"
        />
        <Reveal>
          <p className="mb-6 text-xs font-medium tracking-wide text-faint">핵심 정서</p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {MOODS.map((m) => (
              <span key={m} className="text-[clamp(1.5rem,3vw,2.4rem)] font-semibold tracking-[-0.035em] text-soft-blue">
                {m}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-16 max-w-3xl border-t border-line pt-8">
          <p className="text-xs font-medium tracking-wide text-faint">참고 방향</p>
          <p className="t-lead mt-3">
            고품질 어린이 그림책 + 부드러운 3D 장난감 + 별빛이 흐르는 판타지 우주 + 현대적인 게임 UI.
          </p>
          <p className="t-body mt-3">
            지나치게 유아적이거나 복잡한 게임 화면을 지양하고, 어린이의 상상력을 돋보이게 하는 세련되고 일관된 비주얼을
            추구합니다.
          </p>
        </Reveal>
      </Section>

      <Section id="color" tone="slate">
        <SectionHeader
          eyebrow="Color System"
          title="역할에서 출발해, 두 개의 테마로."
          lead="3주차에는 색의 역할을 먼저 정했고, 기획 단계의 ‘밤 친구 모드 / 꾸미기 모드’ 두 팔레트는 실제 구현에서 ‘어린이 모드 / 성인 모드’ 두 테마로 정리했습니다."
        />

        <Reveal className="mb-6 flex items-center gap-3">
          <Badge>3주차 · 역할 정의</Badge>
        </Reveal>
        <TableWrap caption="컬러 역할">
          <tbody>
            {ROLES.map(([a, b]) => (
              <tr key={a}>
                <td className="w-40 whitespace-nowrap">{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <Reveal className="mt-8">
          <DotList
            items={[
              '강한 원색을 화면 전체에 과도하게 사용하지 않는다.',
              '그라데이션은 배경, 주요 버튼, 특별한 보상 영역에만 제한적으로 사용한다.',
              '장식용 별, 행성, 성운, 작은 빛 효과는 분위기를 만드는 보조 요소로 활용하되, 텍스트나 주요 조작 요소를 방해하지 않는다.',
            ]}
          />
        </Reveal>

        <div className="mt-24 grid gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <Badge>4 · 6주차 · 기획 단계</Badge>
            </div>
            <h3 className="t-h3">밤 친구 모드</h3>
            <p className="t-body mt-3 !text-[0.98rem]">
              SF 네온 디자인을 포근한 밤하늘로 재해석. 눈부심 · 자극을 지양합니다.
            </p>
            <div className="mt-8 space-y-6">
              <Swatches
                label="Base"
                items={[
                  { hex: '#1A202C', name: '미드나이트 네이비' },
                  { hex: '#2D3748', name: '딥 퍼플' },
                ]}
              />
              <Swatches
                label="Accent"
                items={[
                  { hex: '#319795', name: '별빛 시안' },
                  { hex: '#ECC94B', name: '부드러운 노랑' },
                ]}
              />
            </div>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              꾸미기 모드(Creative Daylight Mode)는 파스텔 민트, 하늘색, 연보라, 밝은 노랑의 밝은 팔레트로 캐릭터와 꾸미기
              오브젝트 간 명도 대비를 확보하도록 정의했습니다.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mb-6 flex items-center gap-3">
              <Badge>8주차 · 구현 명세</Badge>
            </div>
            <h3 className="t-h3">Night Buddy · Low-Stimulus</h3>
            <p className="t-body mt-3 !text-[0.98rem]">
              배경을 짙은 네이비와 밤하늘 보라로 전환해 눈부심을 줄이고, 6초 주기의 잔잔한 별빛 애니메이션만 천천히
              움직이도록 정의했습니다.
            </p>
            <div className="mt-8">
              <Swatches
                label="Color Palette Shift"
                items={[
                  { hex: '#0F172A', name: '짙은 네이비' },
                  { hex: '#1E1B4B', name: '밤하늘 보라' },
                ]}
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-24 border-t border-line-strong pt-16">
          <Reveal className="mb-12 flex items-center gap-3">
            <Badge tone="accent">11주차 · 최종 구현</Badge>
            <span className="text-sm text-muted">어린이 모드 / 성인 모드 두 테마</span>
          </Reveal>
          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-faint">KIDS MODE</p>
              <h3 className="t-h3 mt-2">Colorful Space Playground</h3>
              <DotList
                className="mt-5"
                items={['선명한 바이올렛 우주로 밤을 놀이 공간으로 표현', '노랑 · 민트 · 하늘 · 분홍 포인트로 버튼과 아이템 구분', '둥근 큰 버튼, 이모지 아이콘']}
              />
              <div className="mt-8 space-y-6">
                <Swatches label="Base" items={[{ hex: '#1C0C66' }, { hex: '#2A1290' }, { hex: '#6B3BFF' }]} />
                <Swatches label="Accent" items={[{ hex: '#FFC83D' }, { hex: '#2FD8B0' }, { hex: '#3FD0FF' }, { hex: '#FF5FA2' }]} />
                <Swatches label="Soft" items={[{ hex: '#D9CEFF' }]} />
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="font-mono text-xs tracking-[0.2em] text-faint">ADULT MODE</p>
              <h3 className="t-h3 mt-2">Midnight Sanctuary</h3>
              <DotList
                className="mt-5"
                items={['거의 검은 배경과 반투명 글래스 카드로 눈부심 최소화', '달빛 숲 · 호수 SVG 풍경', '얇은 선 아이콘, 차분한 조명']}
              />
              <div className="mt-8 space-y-6">
                <Swatches label="Base" items={[{ hex: '#06070F', name: '딥 네이비 블랙' }]} />
                <Swatches label="Accent" items={[{ hex: '#9D7BFF' }, { hex: '#6B45F0' }, { hex: '#7FE6D3' }]} />
                <Swatches label="Text" items={[{ hex: '#ECEBFF' }, { hex: '#9AA0C3' }]} />
              </div>
            </Reveal>
          </div>
          <div className="mt-12">
            <SourceTag>3 · 4 · 6 · 8 · 11주차 기획서</SourceTag>
          </div>
        </div>
      </Section>

      <Section id="graphic" tone="night">
        <SectionHeader eyebrow="Character & Graphic" title="같은 세계의 캐릭터처럼." source="3주차 설정서 · 3장 · 11주차 기획서 수정본 · 5-2" />
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {[
            [
              '캐릭터 · 행성',
              '둥글고 부드러운 실루엣을 기본으로 한다. 외계인은 색상, 눈 모양, 표정, 장식, 액세서리를 조합할 수 있게 디자인하고, 재질 · 명암 · 비율 · 외곽선 스타일은 통일해 같은 세계의 캐릭터처럼 보이게 한다.',
            ],
            [
              '아이콘',
              '단순하고 직관적인 형태를 사용한다. 주요 기능은 텍스트 없이도 의미를 유추할 수 있는 상징으로 표현하고, 필요하면 짧은 한글 레이블을 함께 표시한다.',
            ],
            [
              '배경 요소',
              '별자리, 작은 행성, 궤도, 우주 정거장 등을 활용한다. 기능과 콘텐츠에 따라 시각적 밀도를 조절해, 캐릭터와 조작 오브젝트가 항상 가장 잘 보이게 한다.',
            ],
          ].map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.05} className="border-t border-line-strong pt-6">
              <h3 className="text-lg font-semibold tracking-tight text-heading">{a}</h3>
              <p className="t-body mt-3 !text-[0.98rem]">{b}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid items-center gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
          <Reveal>
            <p className="t-eyebrow mb-4">ABITER 외계인</p>
            <p className="t-lead">
              둥근 머리와 짧은 몸, 큰 검은 눈, 보라색 구슬 안테나를 가진 매끄러운 민트색 3D 피규어 스타일.
            </p>
            <p className="t-body mt-4">
              SVG 파츠 조합으로 그려 커스터마이징 · 표정 · 성장 효과를 실시간으로 반영합니다. 두 모드에서 같은 캐릭터를 쓰고,
              성인 모드에서는 조명을 낮춰 차분하게 보여 줍니다.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="relative flex items-center justify-center py-6">
            <div aria-hidden className="glow-moon absolute h-[320px] w-[320px]" />
            <Alien variant="big-happy" float className="relative w-[150px] md:w-[180px]" />
          </Reveal>
        </div>

        <Reveal className="surface-card mt-16 overflow-hidden p-6 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-semibold text-heading">실제 서비스의 외계인 친구</p>
            <p className="text-xs text-faint">taepi04.github.io/myabiter · v2.0.0 원본 이미지</p>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-6">
            {(
              [
                ['big-happy', '윙크'],
                ['big-smile', '미소'],
                ['one-smile', '외눈'],
                ['three-smile', '세 눈'],
                ['sleepy-smile', '졸린 눈'],
                ['sleepy-nightcap', '수면 모자'],
              ] as const
            ).map(([v, label]) => (
              <li key={v} className="flex flex-col items-center">
                <Alien variant={v} className="w-[64px] md:w-[84px]" />
                <span className="mt-3 text-xs text-muted">{label}</span>
              </li>
            ))}
          </ul>
          <p className="t-caption mt-8">눈 · 입 · 꾸미기 파츠를 조합해 표정과 모습이 바뀝니다. (눈 7종 · 입 6종 · 꾸미기 등 — 11주차 3-1)</p>
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-2">
          <Reveal>
            <p className="t-eyebrow mb-4">Logo</p>
            <p className="text-5xl font-bold tracking-[0.2em] text-heading md:text-6xl">
              ABIT<span className="text-lavender">ER</span>
            </p>
            <p className="t-body mt-6">“ABIT” + 강조된 “ER” + 별 장식 워드마크. 테마 컬러 #1C0C66.</p>
            <p className="t-caption mt-2">이 사이트의 로고 표기는 워드마크 구성을 단순화해 사용했습니다.</p>
          </Reveal>
        </div>
      </Section>

      <Section id="interaction" tone="deep">
        <SectionHeader eyebrow="Layout & Interaction" title="한 화면에는, 하나의 핵심 행동." source="3주차 설정서 · 4장 · 7주차 기획서 · 06" />
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <DotList
              items={[
                '전체 UI는 일관된 간격, 둥근 모서리, 명확한 위계, 넉넉한 여백을 사용한다.',
                '어린이가 쉽게 누를 수 있도록 주요 버튼과 조작 영역을 충분히 크게 만든다.',
                '한 화면에는 핵심 행동을 명확하게 제시하고, 불필요한 메뉴와 복잡한 정보를 줄인다.',
                '현재 위치, 다음 행동, 완료 상태를 쉽게 이해할 수 있도록 표시한다.',
                '만들기, 꾸미기, 이동, 선택, 수집 등 직접 조작하는 요소는 시각적으로 구별한다.',
                '버튼을 누르거나 아이템을 획득할 때 짧고 부드러운 애니메이션과 시각적 피드백을 제공한다.',
                '애니메이션은 조작을 방해하지 않으며, 과도한 깜빡임이나 빠른 화면 전환을 사용하지 않는다.',
                '빈 화면도 비워 두지 않고, 다음에 무엇을 할 수 있는지 친근하게 안내한다.',
              ]}
            />
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mb-6 text-xs font-medium tracking-wide text-faint">공통 UI 규격</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['48px+', '터치 영역'],
                ['16px+', '글자 크기 권장'],
                ['상시', '하단 탭 노출'],
                ['분리', '보호자 설정 영역'],
              ].map(([a, b]) => (
                <div key={b} className="surface-card p-6">
                  <p className="text-3xl font-semibold tracking-tight text-soft-blue">{a}</p>
                  <p className="mt-2 text-sm text-muted">{b}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <div className="mb-4 flex items-center gap-3">
                <Badge>4주차 · 기획 단계</Badge>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-heading">Clean View</h3>
              <p className="t-body mt-3 !text-[0.95rem]">
                복잡한 HUD 레이어, 장식용 그리드, 불필요한 UI 요소를 최소화하고 미리보기 영역과 핵심 조작 버튼에 집중하도록
                구성한 어린이 전용 화면 가독성 설계 원칙. 5주차 설문에서 복잡함 해소 효과 평균 4.5점을 받았습니다.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="wireframe" tone="night" wide>
        <SectionHeader
          eyebrow="Wireframe"
          title="모바일 와이어프레임 15화면."
          lead="실제 구현된 화면 구성(src/screens)을 바탕으로 정리한 모바일 기준 저해상도 와이어프레임입니다. X 상자는 캐릭터 · 일러스트 영역이며, 성인 모드의 실제 화면은 딥 네이비 + 반투명 글래스 카드입니다."
          source="10주차 · 11주차 7장 · 13주차 6-3"
        />
        <WireframeGallery />
      </Section>

      <Section id="tech" tone="slate">
        <SectionHeader
          eyebrow="Implementation"
          title="AI 바이브 코딩으로 만든 실제 서비스"
          lead="7주차에 스택 · 금지사항 · 완료 기준을 함께 지시하는 방식을 정하고, 단계마다 ‘새로고침 후에도 유지되는가’를 검증하며 구현했습니다."
          source="11주차 기획서 수정본 · 9장 · 7주차 기획서 · 10"
        />
        <TableWrap caption="기술 구현">
          <tbody>
            {TECH.map(([a, b]) => (
              <tr key={a}>
                <td className="w-40 whitespace-nowrap">{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <div className="mt-16 grid gap-3 md:grid-cols-3">
          {[
            ['요구사항 명시', '스택 · 화면 · 상태 저장'],
            ['금지사항 명시', '어린이 안전 기본값 — GPS · 외부 네트워크 · 채팅 · 결제 · 광고 금지'],
            ['완료 기준 명시', '새로고침 · 연동 테스트'],
          ].map(([a, b]) => (
            <Reveal key={a} className="surface-card p-7">
              <p className="font-semibold text-heading">{a}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Note>
            7주차 Build Spec은 React + Vite + TypeScript, 전역 Context, localStorage(abiter:v1)로 계획했으며, 최종 구현은 위 표와
            같이 React 18 + Vite 5와 GameContext로 정리되었습니다.
          </Note>
        </Reveal>
      </Section>
    </PageShell>
  )
}
