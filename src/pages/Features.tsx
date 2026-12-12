import { Figure } from '../components/Figure'
import { PageShell } from '../components/PageShell'
import { Badge, DotList, Note, Reveal, Section, SectionHeader, TableWrap } from '../components/ui'
import { CHAPTERS } from '../lib/router'

const chapter = CHAPTERS[3]

type Menu = { icon?: string; name: string; hash: string; img: string; isNew?: boolean; features: string[]; ux: string[] }

const KIDS: Menu[] = [
  {
    icon: '🏠',
    name: '홈',
    hash: '#home',
    img: 'kids-home',
    features: ['마우스 · 터치를 눈으로 따라보고 깜빡이는 외계인, 누르면 웃고 말풍선으로 대답', '게임 시작하기 / 나의 외계인 / 나의 행성 바로가기'],
    ux: ['첫 화면에서 캐릭터와 바로 교감', '큰 시작 버튼 하나로 진입'],
  },
  {
    icon: '🎨',
    name: '만들기',
    hash: '#create',
    img: 'kids-create',
    features: [
      '몸 색 10종 · 몸 모양 5종 · 눈 7종 · 입 6종 · 안테나 · 날개 · 뿔 · 액세서리 10종',
      '성격 5종(용감한 · 다정한 · 호기심 많은 · 장난꾸러기 · 졸린 친구), 능력 5종',
      '이름 짓기와 추천 이름, 🎲 깜짝 변신, 완성 축하 모달',
    ],
    ux: ['실시간 미리보기 영역 극대화', '5개 탭(색 · 모양 / 얼굴 / 꾸미기 / 마음 / 이름)으로 단계 분리', '원터치 선택, 조합 중심'],
  },
  {
    icon: '👽',
    name: '내 친구',
    hash: '#alien',
    img: 'kids-alien',
    isNew: true,
    features: ['쓰다듬기, 6가지 대화 (공감 먼저 → 안심 → 함께할 일 제안)', '성격별 말투, 능력 쓰기, 성장 단계 확인', '대화 끝에 관련 활동 바로가기 (예: 그림자 놀이)'],
    ux: ['두려움을 부정하지 않는 대화', '잠긴 대화는 성장 조건을 쉽게 안내'],
  },
  {
    icon: '🪐',
    name: '내 행성',
    hash: '#planet',
    img: 'kids-planet',
    features: [
      '장식 12종(별나무, 달 모양 집, 구름 침대, 별빛 호수 등) 끌어 놓기 / 톡 눌러 놓기',
      '옮기기 · 크기 조절 · 뒤집기 · 치우기 · 모두 치우기 · 저장',
      '장식 터치 반응(별이 떨어짐, 창문 불 켜짐), 땅을 누르면 외계인이 걸어감',
      '하늘 배경 4종 (보랏빛 우주, 분홍 새벽, 오로라, 은하수)',
    ],
    ux: ['드래그 앤 드롭 + 탭 두 가지 조작 제공', '언제든 다시 편집 가능', '실제 위치 정보 없이 가상 공간만 사용'],
  },
  {
    icon: '🔦',
    name: '밤 모험',
    hash: '#adventure',
    img: 'kids-adventure',
    features: [
      '그림자 변신 게임: 손전등으로 벽 그림자를 비추고 정체를 맞히면 귀여운 동물로 변신 (토끼 · 고양이 · 공룡 · 나무 · 구름 · 나비)',
      '그림자 꾸미기 놀이: 모양 · 색 · 장식 · 크기를 골라 벽에 비추기',
      '밤의 소리 탐험: 바람 · 귀뚜라미 · 부엉이 · 비 · 나뭇잎 소리 맞히기 + 소리 도감',
    ],
    ux: ['무서운 대상을 귀여운 정체로 바꾸는 경험', '실패 감점 없는 재시도', '그림자 화면은 배경을 어둡게'],
  },
  {
    icon: '🌙',
    name: '잠자리',
    hash: '#bedtime',
    img: 'kids-bedtime',
    features: [
      '잠자리 미션 5개: 양치 미니게임, 외계인 잠옷 입히기, 인사하기, 오늘 기분 이야기, 자장가 → 완료 시 칭찬 + 별',
      '자장가 3곡: 반짝반짝 작은 별, 브람스 자장가, 별빛 오르골 (반복, 화면 어둡게)',
      '꿈나라 이야기 4편: 선택에 따라 결말이 달라지는 동화 (결말 15개), 🔈 읽어 주기',
    ],
    ux: ['실제 잠자리 습관과 연결된 루틴', '자장가 화면에서 배경음악 자동 정지', '글 읽어주기로 글을 모르는 아이도 이용'],
  },
  {
    icon: '🎁',
    name: '보물함',
    hash: '#collection',
    img: 'kids-collection',
    features: [
      '가진 별 / 모은 별, 성장 단계',
      '기록 통계 (나눈 이야기, 찾은 그림자, 찾은 소리, 이야기 결말, 잠자리 미션)',
      '상점: 별로 열기 / 성장 단계로 열림, 그림자 도감',
    ],
    ux: ['유료 결제 없음, 놀이로만 보상', '별을 써도 성장은 줄지 않음'],
  },
]

const ADULT: Menu[] = [
  {
    name: '밤 공간',
    hash: '#a-home',
    img: 'adult-home',
    features: [
      '달빛 숲과 호수 풍경 속 외계인, 시간대별 인사, 연속 방문 기록',
      '“오늘 밤, 마음은 어떤가요?” 체크인 (평온해요 · 불안해요 · 피곤해요 · 생각이 많아요) → 알맞은 기능 추천',
      '타이머 · 사운드 · 생각 비우기 · 감정 기록 상태 타일',
    ],
    ux: ['지금 상태에 맞는 다음 행동 한 가지만 제안', '낮은 밝기, 반투명 글래스 카드'],
  },
  {
    name: '대화',
    hash: '#a-talk',
    img: 'adult-talk',
    features: ['추천 문장 또는 직접 쓴 글에 공감형 답변 + 다음 행동 제안', '위기 표현이 보이면 자살예방상담전화 109, 112 · 119를 먼저 안내'],
    ux: ['대화 내용은 저장하지 않음', '판단하지 않는 어조'],
  },
  {
    name: '사운드스케이프',
    hash: '#a-sound',
    img: 'adult-sound',
    features: ['밤비 · 파도 · 숲 · 여름밤 · 모닥불 · 우주 6가지 소리를 끝없이 생성', '원형 플레이어, 이퀄라이저, 15/30/60분 뒤 자동으로 꺼지기'],
    ux: ['화면을 옮겨도 소리 유지'],
  },
  {
    name: '생각 비우기',
    hash: '#a-mind',
    img: 'adult-mind',
    features: ['생각을 적으면 별이 되어 떠오르며 사라짐 (내용 저장 안 함)', '4-4-6 숨 고르기'],
    ux: ['쓰기 → 놓아주기의 상징적 인터랙션'],
  },
  {
    name: '감정 기록',
    hash: '#a-journal',
    img: 'adult-journal',
    features: ['감정 7가지(평온 · 기쁨 · 감사 · 피곤 · 불안 · 슬픔 · 예민) 색, 강도, 관련 태그, 메모', '최근 7일 막대, 28일 “감정 은하”, 지난 기록과 지우기'],
    ux: ['감정을 색으로 시각화', '기록은 기기에만 저장'],
  },
  {
    name: '수면 타이머',
    hash: '#a-timer',
    img: 'adult-timer',
    features: [
      '원형 보라색 발광 타이머 (10~90분), 함께 들을 소리 선택',
      '마지막 1분 동안 소리가 서서히 줄어듦, 잠드는 · 일어나는 시간 표시, 화면 어둡게',
    ],
    ux: ['갑작스러운 정지 없이 페이드아웃', '타이머 종료 알림'],
  },
]

const GROWTH: [string, string, string][] = [
  ['1. 첫 만남 🥚', '0', '작은 몸, 기본 대화 3개, 기본 별빛 능력'],
  ['2. 친구 되기 🤝', '5', '대화 6개 전부 열림, 하트 눈 · 별 눈, 별 왕관'],
  ['3. 빛의 발견 ✨', '20', '몸에서 별빛 오라, 무지개 다리 · 작은 행성 장식, 황금별 색, 오로라 배경'],
  ['4. 밤의 수호자 🛡', '45', '후광 + 궤도 별 애니메이션, 수호자 망토, 은하수 색 · 배경, 꿈 수정'],
]

function MenuBlock({ m, i }: { m: Menu; i: number }) {
  return (
    <Reveal className="grid items-start gap-8 border-t border-line py-14 md:grid-cols-[220px_1fr] md:gap-14 lg:grid-cols-[240px_1fr]">
      <div className={`mx-auto w-[180px] md:mx-0 md:w-full ${i % 2 ? 'md:order-last lg:order-none' : ''}`}>
        <Figure
          src={`images/wireframes/${m.img}.webp`}
          alt={`${m.name} 화면 와이어프레임`}
          width={700}
          height={1450}
          frame="none"
          imgClassName="!rounded-[22px]"
        />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold tracking-[-0.035em] text-heading">
            {m.icon && <span className="mr-2" aria-hidden>{m.icon}</span>}
            {m.name}
          </h3>
          <span className="font-mono text-sm text-soft-blue">{m.hash}</span>
          {m.isNew && <Badge tone="accent">NEW · 구현 단계 추가</Badge>}
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-4 text-xs font-medium tracking-wide text-faint">주요 내용 및 세부 기능</p>
            <DotList items={m.features} />
          </div>
          <div>
            <p className="mb-4 text-xs font-medium tracking-wide text-faint">UX/UI 설계 원칙</p>
            <ul className="space-y-2.5">
              {m.ux.map((u) => (
                <li key={u} className="text-[0.95rem] leading-relaxed text-body">
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Features() {
  return (
    <PageShell
      chapter={chapter}
      lead="실제 웹(v2.0.0)으로 구현된 기능을 메뉴별로 정리했습니다. 각 메뉴 옆의 와이어프레임은 구현된 화면 구성을 바탕으로 그린 모바일 기준 저해상도 설계입니다."
      toc={[
        { id: 'kids', label: '어린이 모드' },
        { id: 'adult', label: '성인 모드' },
        { id: 'growth', label: '성장 · 보상' },
        { id: 'access', label: '사운드 · 접근성' },
        { id: 'safety', label: '안전 · 개인정보' },
      ]}
    >
      <Section id="kids" tone="night" wide>
        <SectionHeader
          eyebrow="Kids Mode · Colorful Space Playground"
          title="어린이 모드, 일곱 개의 메뉴."
          lead="만들기 → 친구와 교감 → 행성 꾸미기 · 밤 모험 → 잠자리 루틴 → 보상 · 성장으로 이어집니다."
          source="11주차 기획서 수정본 · 3-1 · 7-2"
        />
        <div className="border-b border-line">
          {KIDS.map((m, i) => (
            <MenuBlock key={m.hash} m={m} i={i} />
          ))}
        </div>
      </Section>

      <Section id="adult" tone="slate" wide>
        <SectionHeader
          eyebrow="Adult Mode · Midnight Sanctuary"
          title="성인 모드, 여섯 개의 쉼."
          lead="‘밤’이라는 상황은 어린이만의 문제가 아니라는 점에 주목해 구현 단계에서 새로 추가한 모드입니다."
          source="11주차 기획서 수정본 · 3-2 · 7-3"
        />
        <Reveal className="mb-6">
          <Badge tone="accent">NEW · 구현 단계 추가</Badge>
        </Reveal>
        <div className="border-b border-line">
          {ADULT.map((m, i) => (
            <MenuBlock key={m.hash} m={m} i={i} />
          ))}
        </div>
      </Section>

      <Section id="growth" tone="night">
        <SectionHeader
          eyebrow="Growth & Reward"
          title="별을 모으면, 친구가 자란다."
          lead="지금까지 모은 별(totalStars)을 기준으로 외계인이 4단계로 성장합니다. 상점에서 별을 써도 성장 단계는 줄지 않습니다."
          source="11주차 기획서 수정본 · 3-3"
        />
        <TableWrap caption="성장 4단계">
          <thead>
            <tr>
              <th>단계</th>
              <th>필요한 별</th>
              <th>변화 및 보상</th>
            </tr>
          </thead>
          <tbody>
            {GROWTH.map(([a, b, c]) => (
              <tr key={a}>
                <td className="whitespace-nowrap">{a}</td>
                <td className="!font-semibold !text-soft-blue">{b}</td>
                <td>{c}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <Reveal className="mt-10">
          <Note>보상은 별 경제(가진 별 / 모은 별), 별로 여는 상점, 성장 해금, 그림자 · 소리 도감으로 구성됩니다. 유료 결제는 없습니다.</Note>
        </Reveal>
      </Section>

      <Section id="access" tone="deep">
        <SectionHeader eyebrow="Sound & Accessibility" title="사운드 및 접근성" source="11주차 기획서 수정본 · 5-3" />
        <div className="divide-y divide-divider border-y border-line">
          {[
            ['소리 설정 (상단 🔊)', '전체 끄기, 소리 크기, 배경 음악, 효과음, 글 자동 읽어주기(브라우저 음성)를 따로 켜고 끄기.'],
            ['부드러운 자극', '모든 소리는 천천히 시작하며, 번쩍이는 효과나 갑작스러운 큰 소리를 쓰지 않습니다.'],
            ['동작 줄이기', '운영체제의 ‘동작 줄이기’ 설정을 켜면 애니메이션이 멈춥니다.'],
            [
              '언제든 돌아가기',
              '🏠 버튼과 하단 메뉴로 어디서든 이동, 주소(#planet, #a-timer 등)로 화면이 기억되어 새로고침해도 유지됩니다.',
            ],
            ['한국어 조사 자동 처리', '외계인 이름에 맞춰 이/가, 은/는 등을 자동으로 바꿔 자연스러운 문장을 만듭니다.'],
          ].map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.04} className="grid gap-2 py-8 md:grid-cols-[240px_1fr] md:gap-12">
              <p className="font-semibold text-heading">{a}</p>
              <p className="t-body">{b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="safety" tone="night">
        <SectionHeader
          eyebrow="Safety & Privacy"
          title="안전은 기능이 아니라 기본값."
          lead="위치 · 대화 · 결제 · 광고를 배제하고, 정서적 압박이 없는 상호작용을 설계했습니다."
          source="11주차 기획서 수정본 · 8장"
        />
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
          {[
            ['개인정보 수집 없음', '회원가입, 이름 · 연락처 · 위치(GPS) 입력이 없습니다. 모든 기록은 사용하는 기기 브라우저의 localStorage에만 저장되고 서버로 보내지 않습니다.'],
            ['안전한 상호작용', '공개 채팅과 사용자 간 대화 기능이 없습니다. 성인 모드 대화와 생각 비우기 내용은 저장하지 않습니다.'],
            ['위기 대응 안내', '성인 모드 대화에서 위기 표현이 보이면 자살예방상담전화 109, 112 · 119를 먼저 안내합니다.'],
            ['정서적 안전장치', '실패해도 감점이 없고 언제나 칭찬과 별 보상을 줍니다. 전문 의료 · 치료가 아닌 ‘정서적 지원 놀이’로 정의합니다.'],
            ['보호자 관리', '기록 초기화는 보호자 안내 메뉴 안에 두고 두 번 확인합니다.'],
            [
              '외부 에셋 없음',
              '그래픽은 SVG · CSS · 이모지, 소리는 Web Audio API로 직접 만들어 외부 이미지 · 오디오 · 유료 에셋을 쓰지 않습니다. 자장가는 저작권이 만료된 곡과 자체 제작곡만 사용합니다.',
            ],
          ].map(([a, b], i) => (
            <Reveal key={a} delay={(i % 2) * 0.06} className="border-t border-line-strong pt-6">
              <h3 className="text-lg font-semibold tracking-tight text-heading">{a}</h3>
              <p className="t-body mt-3 !text-[0.98rem]">{b}</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </PageShell>
  )
}
