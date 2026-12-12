import { Gamepad2, HeartHandshake, Palette, ShieldCheck, Star } from 'lucide-react'
import { PageShell } from '../components/PageShell'
import { Note, PullQuote, Reveal, Section, SectionHeader, TableWrap } from '../components/ui'
import { CHAPTERS } from '../lib/router'

const chapter = CHAPTERS[0]

const VALUES = [
  {
    icon: Palette,
    en: 'Creativity',
    ko: '창의성',
    d: '몸 색 · 모양 · 눈 · 입 · 안테나 · 날개 · 뿔 · 액세서리 조합과 성격 · 능력 · 이름 설정으로 나만의 외계인을 만듭니다.',
  },
  { icon: Gamepad2, en: 'Fun', ko: '재미', d: '행성 꾸미기, 그림자 변신 게임, 소리 맞히기, 선택형 동화로 놀이에 몰입합니다.' },
  { icon: Star, en: 'Engagement', ko: '참여', d: '별을 모아 성장 단계를 올리고 아이템을 여는 능동적 성장 경험을 만듭니다.' },
  {
    icon: HeartHandshake,
    en: 'Support',
    ko: '정서적 지원',
    d: '공감 먼저 → 안심 → 함께할 일 제안 순서의 대화, 잠자리 루틴, 성인용 감정 기록 · 생각 비우기를 제공합니다.',
  },
  {
    icon: ShieldCheck,
    en: 'Safety',
    ko: '안전성',
    d: '회원가입 · 위치 · 개인정보 수집이 없고, 번쩍임 · 큰 소리를 배제하며, 위기 표현 시 상담 전화를 안내합니다.',
  },
]

const DEFINITION: [string, string][] = [
  ['서비스명', '아비터 (ABITER)'],
  ['플랫폼', '반응형 웹 (모바일 · 태블릿 · PC)'],
  ['주 사용자', '4~7세 어린이와 보호자'],
  ['보조 사용자', '잠들기 전 휴식이 필요한 성인 (보호자 포함)'],
  ['이용 상황', '잠들기 전 10~20분, 침실'],
  ['이용 방식', '회원가입 없이 바로 시작, 처음에 모드 선택'],
]

const CORES = [
  {
    k: '무서움을 ‘정체 찾기 놀이’로',
    d: '벽의 그림자를 비추면 귀여운 동물로 변하고, 밤의 소리를 맞히며 어둠의 정체를 직접 확인합니다.',
  },
  {
    k: '잠자리를 ‘미션 루틴’으로',
    d: '양치 · 잠옷 · 인사 · 기분 이야기 · 자장가 5개 미션이 매일 밤 같은 순서의 잠들기 습관을 만듭니다.',
  },
  {
    k: '개인정보 0, 운영비 0',
    d: '회원가입 · 위치 · 서버 저장 없이 기기에만 기록하고, 광고 · 결제가 없어 보호자가 안심하고 맡길 수 있습니다.',
  },
]

export default function Overview() {
  return (
    <PageShell
      chapter={chapter}
      lead="아비터가 무엇이고, 누구를 위해, 어떤 가치를 지키는 서비스인지 정리합니다."
      toc={[
        { id: 'core', label: '핵심' },
        { id: 'definition', label: '서비스 정의' },
        { id: 'values', label: '5대 핵심 가치' },
        { id: 'goal', label: '목표와 북극성' },
      ]}
    >
      <Section id="core" tone="night">
        <PullQuote cite="13주차 기획서 최종 수정안 · 1장 핵심">
          “무서운 밤을 놀이로,
          <br />
          걱정 많은 밤을 쉼으로.”
        </PullQuote>
        <Reveal className="mx-auto mt-12 max-w-2xl text-center">
          <p className="t-lead">
            아이가 잠들기 전 10분을 외계인 친구와의 놀이 루틴으로 바꾸고, 아이가 잠든 뒤에는 같은 친구가 보호자의
            휴식을 돕는 가족용 밤 루틴 웹 서비스.
          </p>
        </Reveal>
        <div className="mt-24 grid gap-12 md:mt-32 md:grid-cols-3 md:gap-10">
          {CORES.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.06} className="border-t border-line-strong pt-8">
              <p className="font-mono text-xs text-faint">핵심 {i + 1}</p>
              <h3 className="t-h3 mt-4">{c.k}</h3>
              <p className="t-body mt-4">{c.d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="definition" tone="slate">
        <SectionHeader
          eyebrow="Definition"
          title="서비스 정의"
          lead="아이가 직접 만든 외계인 친구와 함께 밤의 그림자와 소리를 탐험하고, 잠자리 미션과 동화로 하루를 마무리하도록 돕는 웹 서비스입니다. 같은 외계인 친구가 성인 모드에서는 대화, 사운드, 감정 기록, 수면 타이머로 보호자의 밤을 함께합니다."
          source="13주차 기획서 최종 수정안 · 3장"
        />
        <TableWrap caption="서비스 정의">
          <tbody>
            {DEFINITION.map(([k, v]) => (
              <tr key={k}>
                <td className="w-44">{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <Reveal className="mt-10">
          <Note>아비터는 전문 치료가 아닌 ‘정서 지원 놀이’로 정의합니다. (4 · 6 · 11 · 13주차 기획서 공통)</Note>
        </Reveal>
      </Section>

      <Section id="values" tone="night">
        <SectionHeader eyebrow="5 Core Values" title="다섯 가지 핵심 가치" source="11주차 기획서 수정본 · 1-2" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {VALUES.map((v, i) => (
            <Reveal
              key={v.en}
              delay={i * 0.05}
              className={`surface-card flex flex-col p-7 transition-colors duration-500 hover:bg-elevated lg:col-span-2 ${
                i >= 3 ? 'lg:col-span-3' : ''
              }`}
            >
              <span className="icon-orb">
                <v.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <p className="mt-7 font-mono text-xs tracking-widest text-soft-blue">{v.en}</p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-heading">{v.ko}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-body">{v.d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="goal" tone="deep">
        <SectionHeader eyebrow="Goal" title="최종 목표" source="13주차 기획서 최종 수정안 · 5장" />
        <PullQuote>“아이가 보호자 도움 없이, 무섭지 않게, 매일 밤 잠자리 루틴을 끝내는 것.”</PullQuote>
        <p className="t-caption mt-6 text-center">측정 가능한 목표치는 ‘전략과 정보 구조’ 장에 정리했습니다.</p>

        <div className="mt-24 grid gap-14 md:mt-32 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="t-eyebrow mb-4">North Star · 4주차</p>
            <h3 className="t-h3">북극성</h3>
            <p className="t-body mt-4">
              전 세계 어린이 사용자가 자신만의 외계인 친구를 직접 만들고 가상 우주 공간을 자유롭게 꾸미며, 밤과 어두운
              공간에 대한 두려움을 친근한 탐험 놀이로 극복할 수 있도록 돕는다.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="t-eyebrow mb-4">North Star Metric · 7주차</p>
            <h3 className="t-h3">주간 의미 있는 우주 경험 완료 어린이 수</h3>
            <p className="t-body mt-4">
              한 주 동안 핵심 활동 중 하나 이상을 완료한 고유 사용자 수 — 외계인을 만들고 저장 · 가상 지도 꾸미고 저장 ·
              탐험 미션 완료 · 밤 친구 활동 완료.
            </p>
            <p className="t-caption mt-4">7주차 기획서에서 ‘신규 제안 지표’로 표기된 항목입니다.</p>
          </Reveal>
        </div>
      </Section>
    </PageShell>
  )
}
