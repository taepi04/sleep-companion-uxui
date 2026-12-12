import { ArrowRight, HeartPulse, LockKeyhole, MessageSquareOff } from 'lucide-react'
import { Figure } from '../components/Figure'
import { PageShell } from '../components/PageShell'
import { Badge, Note, Reveal, Section, SectionHeader, SourceTag, TableWrap } from '../components/ui'
import { CHAPTERS } from '../lib/router'

const chapter = CHAPTERS[2]

const NEEDS: [string, string, string, string][] = [
  [
    '사용자 요구',
    '5주차 설문 · FGI',
    '설문 자유 응답에서 “외계인 꾸미기가 있으면 좋겠다”, “외계인 · UFO의 확실한 그래픽이 있으면 더 재미있겠다”는 의견이 나왔습니다.',
    '외계인 만들기를 모든 활동의 출발점으로 설정',
  ],
  [
    '초기 기획의 한계',
    '',
    'GPS 제보 · 신호 분석 중심의 SF 탐사 앱은 어린이에게 복잡하고, 실시간 위치 공유는 아동 안전에 맞지 않았습니다.',
    '가상 공간 · 놀이 미션 · 위치 수집 0',
  ],
  [
    '밤 시간의 어려움',
    '',
    '어둠 속 그림자와 소리는 아이에게 정체를 알 수 없는 대상이 되기 쉽고, 잠자리에 드는 과정은 매일 반복되는 실랑이가 되기 쉽습니다.',
    '그림자 · 소리 정체 찾기, 잠자리 미션 루틴',
  ],
  [
    '보호자의 우려',
    '',
    '아이에게 맡기는 앱에서 회원가입, 광고, 결제 유도, 개인정보 수집이 걱정됩니다.',
    '가입 · 광고 · 결제 없음, 기기에만 저장',
  ],
  ['보호자의 밤', '', '아이를 재운 뒤 보호자도 생각을 정리하고 쉬는 시간이 필요합니다.', '성인 모드 6개 기능'],
]

const GOALS: [string, string, string, string][] = [
  ['과정 완수성', '보호자 도움 없이 외계인 만들기 완료', '5명 중 4명 이상 (80%)', '어린이 UT 직접 관찰'],
  ['루틴 효율', '잠자리 미션 5개 완료 소요 시간', '평균 10분 이내', '관찰 · 시간 측정'],
  ['정서 안전성', '그림자 게임 중 불안 · 거부 반응', '0건', '관찰 · 아동 인터뷰'],
  ['직관성', '하단 7개 메뉴 중 원하는 메뉴 찾기', '10초 이내', '태스크 수행 시간'],
  ['보호자 신뢰', '“안심하고 맡길 수 있다” 동의 정도', '5점 중 4.0 이상', '보호자 설문'],
  ['성인 모드', '마음 체크인 후 추천 기능 실행 비율', '60% 이상', '성인 UT · 인터뷰'],
  ['운영 효율', '월 운영비 / 모바일 첫 화면 표시', '0원 / 3초 이내', '배포 비용 · 기기 측정'],
]

const GUIDES = [
  {
    no: '01',
    name: 'Privacy First',
    d: '위치 정보 및 개인정보 수집 최소화. 실제 GPS 실시간 추적과 집 주소 입력을 배제하고, 가상 우주 지도를 기본 환경으로 제공해 위치 노출 위험을 차단한다. 연락처나 사진 입력을 요구하지 않는다.',
  },
  {
    no: '02',
    name: 'Safe Interaction',
    d: '공개 채팅, 1:1 다이렉트 메시지(DM), 실시간 위치 공유를 기본 서비스에서 제외한다. 유료 결제 유도, 광고 팝업, 연속 접속 강요(스트릭) 시스템을 배제한다.',
  },
  {
    no: '03',
    name: 'Care & Support',
    d: '어둠을 무서워하는 정서를 ‘잘못된 것’으로 표현하지 않는다. 자극적인 사운드, 급격한 화면 번쩍임, 위협적인 안내 문구를 금지한다.',
  },
]

const FLOW_KIDS = [
  ['모드 선택 · 홈', '첫 방문 시 모드 고르기, 외계인 터치 반응, 게임 시작'],
  ['외계인 만들기', '외형 · 성격 · 능력 · 이름 설정, 완성 축하 → 친구/행성으로 이동'],
  ['친구와 교감', '쓰다듬기, 대화, 능력 쓰기, 대화에서 활동 추천'],
  ['행성 꾸미기 · 밤 모험', '장식 배치, 하늘 바꾸기, 그림자 · 소리 놀이로 별 모으기'],
  ['잠자리 루틴', '잠자리 미션 5개 완료, 자장가 · 꿈나라 이야기'],
  ['보상 · 성장', '별 획득 → 성장 단계 상승 모달, 보물함에서 아이템 열기'],
]
const FLOW_ADULT = [
  ['밤 공간 진입', '시간대별 인사, 연속 방문'],
  ['마음 체크인', '지금 마음 선택 → 기능 추천'],
  ['마음 정리', '대화 · 생각 비우기 · 감정 기록'],
  ['소리 켜기', '사운드스케이프 선택'],
  ['수면 타이머', '시간 설정, 화면 어둡게'],
  ['잠들기', '소리 페이드아웃, 종료 알림'],
]

const IA_CHANGES: [string, string, string][] = [
  ['진입 구조', '앱 실행 · 홈', '모드 고르기(#mode) → 어린이 모드 / 성인 모드'],
  ['하단 메뉴', '5개 (홈 · 만들기 · 지도 · 탐험 · 도감)', '어린이 7개 (홈 · 만들기 · 내 친구 · 내 행성 · 밤 모험 · 잠자리 · 보물함) / 성인 6개'],
  ['공간 꾸미기', '테마 지도 4종', '내 행성: 장식 12종 · 하늘 배경 4종'],
  ['밤 친구 · 탐험', '탐험하기 탭 안에 통합', '밤 모험(그림자 · 소리 놀이)과 잠자리(미션 · 자장가 · 동화)로 분리, 각각 허브 + 하위 화면'],
  ['보호자 영역', '연산 퀴즈 게이트', '🔊 소리 설정 → 👪 보호자 안내 (기록 초기화는 두 번 확인)'],
  ['라우팅 · 저장', 'AbiterContext · localStorage', '주소 해시 라우팅(새로고침 유지) · GameContext · localStorage'],
]

type Node = { name: string; hash: string; note?: string; items: string[] }
const IA_KIDS: Node[] = [
  { name: '🏠 홈', hash: '#home', items: ['외계인 톡 누르기 · 말풍선', '게임 시작하기 → 만들기 / 내 친구', '나의 외계인', '나의 행성'] },
  {
    name: '🎨 만들기',
    hash: '#create',
    note: '두 모드 공통 화면',
    items: ['탭: 색 · 모양 / 얼굴 / 꾸미기 / 마음(성격 · 능력) / 이름', '실시간 미리보기', '깜짝 변신', '완성 → 축하 모달', '→ 내 친구 / 내 행성'],
  },
  { name: '👽 내 친구', hash: '#alien', items: ['쓰다듬기', '대화 6가지', '능력 쓰기', '성장 단계 1–4', '다시 꾸미기', '추천 활동 바로가기'] },
  { name: '🪐 내 행성', hash: '#planet', items: ['장식 상자 12종', '끌어다 놓기 · 옮기기', '크게 · 작게 · 뒤집기 · 치우기', '하늘 바꾸기 4종', '모두 치우기', '저장'] },
  {
    name: '🔦 밤 모험',
    hash: '#adventure',
    note: '허브',
    items: ['그림자 변신 게임 #shadow', '그림자 꾸미기 놀이 #shadowStudio', '밤의 소리 탐험 + 소리 도감 #sounds'],
  },
  {
    name: '🌙 잠자리',
    hash: '#bedtime',
    note: '허브',
    items: ['잠자리 미션 5개 #routine', '자장가 3곡 #lullaby', '꿈나라 이야기 4편 · 결말 15개 #story', '화면 어둡게'],
  },
  {
    name: '🎁 보물함',
    hash: '#collection',
    items: ['가진 별 · 모은 별', '성장 단계', '기록 통계 5종', '상점 (별로 열기 / 단계로 열림)', '그림자 도감', '→ 그림자 찾으러 가기'],
  },
]
const IA_ADULT: Node[] = [
  {
    name: '밤 공간',
    hash: '#a-home',
    items: ['시간대별 인사 · 연속 방문', '“오늘 밤 마음” 체크인 → 기능 추천', '타일 4개 → 타이머 · 사운드 · 생각 비우기 · 감정 기록', '대화하기', '친구 꾸미기 → #create'],
  },
  { name: '대화', hash: '#a-talk', items: ['추천 문장', '직접 입력', '공감 답변 + 다음 행동 제안', '위기 표현 시 109 · 112 · 119 안내', '대화 저장 안 함'] },
  { name: '사운드스케이프', hash: '#a-sound', items: ['소리 6종', '원형 플레이어 · 이퀄라이저', '15 / 30 / 60분 자동 끄기'] },
  { name: '생각 비우기', hash: '#a-mind', items: ['생각 적기 → 별이 되어 사라짐', '4-4-6 숨 고르기', '보낸 생각 수'] },
  { name: '감정 기록', hash: '#a-journal', items: ['감정 7색', '강도', '태그 · 메모', '최근 7일 막대', '28일 감정 은하', '지난 기록 · 지우기'] },
  { name: '수면 타이머', hash: '#a-timer', items: ['원형 타이머 10–90분', '함께 들을 소리', '마지막 1분 페이드아웃', '잠드는 · 일어나는 시간', '화면 어둡게'] },
]

const IA_COMMON: { title: string; items: string[] }[] = [
  {
    title: '모든 화면 공통 (상단 바 · 오버레이)',
    items: [
      '🏠 처음 화면 버튼 — 어린이 #home / 성인 #a-home',
      '모드 바꾸기 버튼 → #mode',
      '🔊 소리 설정 모달 — 전체 끄기, 소리 크기, 배경 음악, 효과음, 글 읽어주기, 👪 보호자 안내(기록 처음부터, 두 번 확인)',
      '하단 메뉴 바 · 토스트 알림 · 성장 단계 축하 모달',
    ],
  },
  {
    title: '라우팅 규칙',
    items: [
      '주소 해시로 화면 기억 (새로고침해도 유지)',
      '모드 미선택 → 항상 #mode',
      '성인 모드에서 어린이 화면 주소 → #a-home으로',
      '어린이 모드에서 #a-* 주소 → #home으로',
      '#mode, #create는 두 모드 공통',
    ],
  },
  {
    title: '데이터 · 상태',
    items: [
      '회원가입 없음, 이 기기 localStorage에만 저장',
      '외계인 · 별 · 성장 · 행성 · 진행 기록 · 설정',
      '성인: 감정 기록, 연속 방문, 타이머 설정',
      '사운드 · 타이머는 화면 이동에도 계속 재생',
    ],
  },
]

const METHOD: [string, string][] = [
  ['기획', '설문(10명) · FGI(9명)로 요구 확인 → 피벗 → 주차별 기획서 · IA로 범위를 좁혀 가는 반복 기획'],
  ['디자인', '3주차 테마 설정서를 기준으로 디자인 토큰 고정 → 어린이(선명한 바이올렛) · 성인(딥 네이비 글래스) 2개 테마. 외계인은 SVG 파츠 조합으로 제작'],
  ['개발', 'AI 바이브 코딩으로 React 18 + Vite 구현. 단계마다 “새로고침 후에도 유지되는가”를 검증. 그래픽은 SVG · CSS, 소리는 Web Audio API로 직접 생성해 외부 에셋 0개'],
  ['데이터 · 배포', '서버 없이 localStorage에만 저장. GitHub Actions로 main 브랜치 push마다 GitHub Pages 자동 배포'],
  ['검증', '5장 목표치 기준 사용성 테스트: 어린이 5명 + 보호자 5명 관찰 · 인터뷰, 성인 5명 인터뷰'],
]

const SCHEDULE: [string, string, string][] = [
  ['3–5주차', '방향 설정 · 사용자 조사', '테마 설정서, 초기 기획서, 설문 · FGI'],
  ['6–8주차', '피벗 · 상세 기획', '기획서 2종, 바이브 코딩 기획서, 기능별 구현 계획서'],
  ['9–11주차', '구조 설계 · 구현', 'IA 구조도, 웹 서비스 배포, 수정 IA · 와이어프레임, 기획서 수정본'],
  ['12–13주차', '정리 · 피드백 반영', 'QR 바로가기, 최종 수정안'],
  ['14주차 이후', '검증 (계획)', '사용성 테스트 결과 보고, 개선안'],
]

function FlowRow({ title, steps }: { title: string; steps: string[][] }) {
  return (
    <div>
      <Reveal>
        <h3 className="mb-8 text-sm font-semibold tracking-wide text-body">{title}</h3>
      </Reveal>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {steps.map(([t, d], i) => (
          <Reveal as="li" key={t} delay={i * 0.05} className="relative surface-card p-6">
            <span className="font-mono text-xs text-soft-blue">STEP {i + 1}</span>
            <p className="mt-3 font-semibold tracking-tight text-heading">{t}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            {i < steps.length - 1 && (
              <ArrowRight className="absolute right-3 top-6 hidden h-4 w-4 text-faint lg:block" aria-hidden />
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

function IaColumn({ mode, sub, nodes }: { mode: string; sub: string; nodes: Node[] }) {
  return (
    <div>
      <div className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-4">
        <p className="font-semibold text-heading">{mode}</p>
        <p className="text-xs text-faint">{sub}</p>
      </div>
      <ul className="space-y-px">
        {nodes.map((n) => (
          <li key={n.hash} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[150px_1fr]">
            <div>
              <p className="font-medium text-heading">{n.name}</p>
              <p className="mt-1 font-mono text-xs text-soft-blue">{n.hash}</p>
              {n.note && <p className="mt-1 text-xs text-faint">{n.note}</p>}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {n.items.map((it) => (
                <span key={it} className="rounded-md border border-line bg-card px-2.5 py-1 text-[0.8rem] leading-snug text-muted">
                  {it}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Strategy() {
  return (
    <PageShell
      chapter={chapter}
      lead="왜 필요한지에서 출발해 얼마나 달성할지를 정하고, 그 목표를 화면과 흐름, 정보 구조로 옮겼습니다."
      toc={[
        { id: 'need', label: '필요성' },
        { id: 'goal', label: '목표' },
        { id: 'principle', label: '설계 원칙' },
        { id: 'flow', label: '사용자 흐름' },
        { id: 'ia', label: '정보 구조' },
        { id: 'method', label: '방법 · 일정' },
      ]}
    >
      <Section id="need" tone="night">
        <SectionHeader eyebrow="Why" title="필요성" source="13주차 기획서 최종 수정안 · 4장" />
        <TableWrap caption="필요성">
          <thead>
            <tr>
              <th>근거</th>
              <th>내용</th>
              <th>서비스의 대응</th>
            </tr>
          </thead>
          <tbody>
            {NEEDS.map(([k, s, d, r]) => (
              <tr key={k}>
                <td className="whitespace-nowrap">
                  {k}
                  {s && <span className="mt-1 block text-xs font-normal text-faint">{s}</span>}
                </td>
                <td>{d}</td>
                <td className="!text-body">{r}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Section>

      <Section id="goal" tone="slate">
        <SectionHeader
          eyebrow="Goal"
          title="측정 가능한 목표"
          lead="“아이가 보호자 도움 없이, 무섭지 않게, 매일 밤 잠자리 루틴을 끝내는 것.” 이 최종 목표를 검증할 수 있도록 영역별 목표치를 정했습니다."
          source="13주차 기획서 최종 수정안 · 5장"
        />
        <TableWrap caption="목표">
          <thead>
            <tr>
              <th>영역</th>
              <th>지표</th>
              <th>목표치</th>
              <th>측정 방법</th>
            </tr>
          </thead>
          <tbody>
            {GOALS.map(([a, b, c, d]) => (
              <tr key={a}>
                <td className="whitespace-nowrap">{a}</td>
                <td>{b}</td>
                <td className="whitespace-nowrap !font-semibold !text-soft-blue">{c}</td>
                <td>{d}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <Reveal className="mt-8">
          <Note>사용성 테스트 전에 설정한 목표치이며 실측값이 아닙니다.</Note>
        </Reveal>
      </Section>

      <Section id="principle" tone="night">
        <SectionHeader
          eyebrow="Principles"
          title="어린이 안전 및 정서 케어 3대 가이드라인"
          lead="어린이의 안전한 이용 환경을 보장하고 정서적 압박을 배제하기 위한 정책입니다."
          source="4주차 기획서 · 3장"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {GUIDES.map((g, i) => (
            <Reveal key={g.no} delay={i * 0.06} className="surface-glass p-8">
              <span className="icon-orb">
                {i === 0 ? <LockKeyhole className="h-5 w-5" strokeWidth={1.7} aria-hidden /> : i === 1 ? <MessageSquareOff className="h-5 w-5" strokeWidth={1.7} aria-hidden /> : <HeartPulse className="h-5 w-5" strokeWidth={1.7} aria-hidden />}
              </span>
              <p className="mt-7 font-mono text-xs text-faint">{g.no}</p>
              <h3 className="t-h3 mt-3">{g.name}</h3>
              <p className="t-body mt-4 !text-[0.98rem]">{g.d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 grid gap-3 md:grid-cols-2">
          <div className="surface-card p-8">
            <p className="text-xs font-medium tracking-wide text-soft-blue">권장 연출</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-heading">“괜찮아, 언제든 쉬어도 돼.”</p>
          </div>
          <div className="surface-card p-8">
            <p className="text-xs font-medium tracking-wide text-faint">금지 연출</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-muted line-through decoration-faint/60">
              “빨리 안 하면 사라져!”, “미션 실패!”
            </p>
          </div>
        </Reveal>
        <Reveal className="mt-16 max-w-3xl">
          <p className="t-eyebrow mb-4">설계 기준 · 11주차</p>
          <p className="t-lead">
            4~7세도 혼자 쓸 수 있도록 <span className="text-heading">큰 버튼, 글 읽어주기, 실패해도 감점 없는 구조</span>를 기본
            원칙으로 정했습니다.
          </p>
        </Reveal>
      </Section>

      <Section id="flow" tone="deep" wide>
        <SectionHeader
          eyebrow="User Flow"
          title="두 개의 밤, 각각 여섯 단계."
          lead="모든 기능을 순서대로 마칠 필요는 없습니다. 언제든 캐릭터 제작이나 다른 활동으로 돌아갈 수 있습니다."
          source="11주차 기획서 수정본 · 4장"
        />
        <div className="space-y-20">
          <FlowRow title="어린이 모드" steps={FLOW_KIDS} />
          <FlowRow title="성인 모드" steps={FLOW_ADULT} />
        </div>
      </Section>

      <Section id="ia" tone="night" wide>
        <SectionHeader
          eyebrow="Information Architecture"
          title="5개 탭에서 두 갈래 구조로."
          lead="9주차 MVP IA는 하나의 홈 아래 5개 핵심 탭이 있는 구조였습니다. 실제 웹을 구현하면서 모드 고르기를 기준으로 어린이 7개 · 성인 6개 메뉴의 2갈래 구조로 다시 그렸습니다."
          source="9주차 IA 구조도 · 10주차 수정 IA 구조도"
        />

        <Reveal className="mb-6 flex items-center gap-3">
          <Badge>9주차 · MVP</Badge>
          <span className="text-sm text-muted">기획 단계의 정보 구조</span>
        </Reveal>
        <Reveal>
          <Figure
            src="images/ia/ia-week09-mvp.webp"
            alt="9주차 아비터 서비스 정보 구조도 (MVP): 앱 실행·홈 아래 홈, 외계인 만들기, 나만의 지도, 탐험하기, 내 도감 5개 탭과 보호자 전용 영역, 화면 간 핵심 연결, 공통 안전 원칙, 구현 구조"
            width={2800}
            height={1900}
            frame="none"
            caption="그림. 아비터 서비스 정보 구조도 (IA · MVP) — 9주차. 클릭하면 원본 크기로 볼 수 있습니다."
          />
        </Reveal>

        <div className="mt-24">
          <Reveal className="mb-8">
            <h3 className="t-h3">9주차 IA 대비 수정 사항</h3>
          </Reveal>
          <TableWrap caption="9주차 대비 10주차 IA 수정 사항">
            <thead>
              <tr>
                <th>항목</th>
                <th>9주차 IA (MVP)</th>
                <th className="!text-lavender">10주차 수정 IA (구현 기준)</th>
              </tr>
            </thead>
            <tbody>
              {IA_CHANGES.map(([a, b, c]) => (
                <tr key={a}>
                  <td className="whitespace-nowrap">{a}</td>
                  <td>{b}</td>
                  <td className="!text-body">{c}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>

        <div className="mt-28">
          <Reveal className="mb-12 max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <Badge tone="accent">10주차 · 구현 기준</Badge>
            </div>
            <h3 className="t-h3">현재 정보 구조</h3>
            <p className="t-body mt-4">
              첫 방문 시 모드 고르기(<span className="font-mono text-soft-blue">#mode</span>) → 어린이 홈(
              <span className="font-mono text-soft-blue">#home</span>) 또는 성인 밤 공간(
              <span className="font-mono text-soft-blue">#a-home</span>). 상단 모드 버튼으로 언제든 전환할 수 있고, 외계인
              만들기(<span className="font-mono text-soft-blue">#create</span>)는 두 모드가 함께 씁니다.
            </p>
          </Reveal>

          <Reveal className="mb-12 grid gap-3 sm:grid-cols-3">
            {[
              ['1층 · 진입', '모드 고르기 (#mode) — 첫 방문 시 자동 표시, 상단 버튼으로 언제든 전환'],
              ['2층 · 메뉴', '어린이 7개 / 성인 6개 하단 메뉴'],
              ['3층 · 하위 화면', '밤 모험 → 그림자 변신 · 그림자 꾸미기 · 소리 탐험 / 잠자리 → 미션 · 자장가 · 꿈나라 이야기'],
            ].map(([a, b]) => (
              <div key={a} className="surface-card p-6">
                <p className="text-xs font-medium tracking-wide text-soft-blue">{a}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
              </div>
            ))}
          </Reveal>

          <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <IaColumn mode="KIDS MODE · 어린이 모드" sub="Colorful Space Playground · 7" nodes={IA_KIDS} />
            </Reveal>
            <Reveal delay={0.08}>
              <IaColumn mode="ADULT MODE · 성인 모드" sub="Midnight Sanctuary · 6" nodes={IA_ADULT} />
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {IA_COMMON.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="border-t border-line-strong pt-6">
                <p className="font-semibold text-heading">{c.title}</p>
                <ul className="mt-4 space-y-2">
                  {c.items.map((it) => (
                    <li key={it} className="text-sm leading-relaxed text-muted">
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20">
            <Figure
              src="images/ia/ia-week10-revised.webp"
              alt="10주차 수정 IA 구조도 원본: ABITER에서 모드 고르기를 거쳐 어린이 모드 7개 메뉴와 성인 모드 6개 메뉴, 각 화면의 기능과 하위 화면, 공통 요소·라우팅 규칙·데이터 상태"
              width={3300}
              height={2586}
              frame="light"
              caption="그림. 수정 IA 구조도 원본 — 10주차 (11 · 13주차 기획서에도 수록). 클릭하면 원본 크기로 볼 수 있습니다."
            />
          </Reveal>
        </div>
      </Section>

      <Section id="method" tone="slate">
        <SectionHeader eyebrow="How" title="방법과 추진 일정" source="13주차 기획서 최종 수정안 · 7장" />
        <TableWrap caption="방법">
          <tbody>
            {METHOD.map(([a, b]) => (
              <tr key={a}>
                <td className="w-36 whitespace-nowrap">{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <div className="mt-20">
          <Reveal className="mb-8">
            <h3 className="t-h3">추진 일정</h3>
          </Reveal>
          <TableWrap caption="추진 일정">
            <thead>
              <tr>
                <th>기간</th>
                <th>단계</th>
                <th>산출물</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE.map(([a, b, c]) => (
                <tr key={a}>
                  <td className="whitespace-nowrap">{a}</td>
                  <td>{b}</td>
                  <td>{c}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <Reveal className="mt-8">
            <Note>
              일정표는 13주차(2026.11.30) 작성 시점 기준입니다. 검증 단계의 실제 진행 결과는 ‘검증과 성과’ 장에서 볼 수
              있습니다.
            </Note>
          </Reveal>
        </div>
        <div className="mt-12">
          <SourceTag>추진 일정 · 13주차 기획서 최종 수정안 7장</SourceTag>
        </div>
      </Section>
    </PageShell>
  )
}
