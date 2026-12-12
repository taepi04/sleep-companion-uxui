import { useEffect, useState } from 'react'

/** 해시 라우팅 — GitHub Pages에서도 새로고침 시 페이지가 유지된다. (#/overview 형식) */
export type RouteId = 'home' | 'overview' | 'research' | 'strategy' | 'features' | 'design' | 'outcome'

export interface Chapter {
  id: Exclude<RouteId, 'home'>
  no: string
  label: string
  title: string
  summary: string
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'overview',
    no: '01',
    label: 'Overview',
    title: '서비스 개요',
    summary: '핵심 한 문장, 세 가지 차별점, 서비스 정의와 5대 핵심 가치',
  },
  {
    id: 'research',
    no: '02',
    label: 'Research',
    title: '리서치와 피벗',
    summary: '설문 10명 · FGI 9명의 목소리와 관측 → 창작 → 듀얼 모드로 이어진 기획의 변화',
  },
  {
    id: 'strategy',
    no: '03',
    label: 'Strategy & IA',
    title: '전략과 정보 구조',
    summary: '필요성과 목표, 설계 원칙, 사용자 흐름, 그리고 진화한 IA 구조도',
  },
  {
    id: 'features',
    no: '04',
    label: 'Features',
    title: '핵심 기능',
    summary: '어린이 모드 7개 · 성인 모드 6개 메뉴, 성장 4단계, 안전과 접근성',
  },
  {
    id: 'design',
    no: '05',
    label: 'UI Design',
    title: 'UI 디자인',
    summary: '테마 설정에서 최종 팔레트까지의 디자인 시스템과 와이어프레임 15화면',
  },
  {
    id: 'outcome',
    no: '06',
    label: 'Validation',
    title: '검증과 성과',
    summary: '사용성 테스트, 실적과 예산, 로드맵, 기대 효과와 결론',
  },
]

const VALID = new Set<RouteId>(['home', ...CHAPTERS.map((c) => c.id)])

function parse(hash: string): RouteId {
  const id = hash.replace(/^#\/?/, '').split(/[?#]/)[0] as RouteId
  return VALID.has(id) ? id : 'home'
}

export function href(id: RouteId) {
  return id === 'home' ? '#/' : `#/${id}`
}

export function useRoute(): RouteId {
  const [route, setRoute] = useState<RouteId>(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const SERVICE_URL = 'https://taepi04.github.io/myabiter/'
