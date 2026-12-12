import { ArrowUpRight } from 'lucide-react'
import { CHAPTERS, SERVICE_URL, href } from '../lib/router'
import { Logo } from './Nav'

export function Footer() {
  return (
    <footer className="border-t border-line bg-night-950">
      <div className="container-wide py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href={href('home')} className="text-ink" aria-label="아비터 홈">
              <Logo />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">
              밤을 함께 건너는 외계인 친구. 3주차 테마 설정부터 14주차 사용성 테스트까지의 UX/UI 기획 과정을 하나의
              웹사이트로 재구성했습니다.
            </p>
          </div>
          <div>
            <p className="t-eyebrow mb-5 text-mute-2">Chapters</p>
            <ul className="space-y-2.5">
              {CHAPTERS.map((c) => (
                <li key={c.id}>
                  <a href={href(c.id)} className="text-sm text-mute transition-colors hover:text-ink">
                    <span className="mr-2 font-mono text-xs text-mute-2">{c.no}</span>
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-eyebrow mb-5 text-mute-2">Service</p>
            <a
              href={SERVICE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-mute transition-colors hover:text-ink"
            >
              taepi04.github.io/myabiter <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-mute-2">
              React 18 + Vite로 구현된 실제 웹 서비스 (v2.0.0)
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-8 text-xs text-mute-2 md:flex-row md:justify-between">
          <p>UX/UI 2 · 남현우 교수님 · 김태희 · 서경대학교 비주얼디자인과</p>
          <p>본 사이트의 모든 내용은 아비터 UX/UI 기획서(3~14주차)를 바탕으로 합니다.</p>
        </div>
      </div>
    </footer>
  )
}
