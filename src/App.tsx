import { lazy, Suspense, useEffect } from 'react'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { useRoute } from './lib/router'
import Home from './pages/Home'

const Overview = lazy(() => import('./pages/Overview'))
const Research = lazy(() => import('./pages/Research'))
const Strategy = lazy(() => import('./pages/Strategy'))
const Features = lazy(() => import('./pages/Features'))
const Design = lazy(() => import('./pages/Design'))
const Outcome = lazy(() => import('./pages/Outcome'))

const PAGES = {
  home: Home,
  overview: Overview,
  research: Research,
  strategy: Strategy,
  features: Features,
  design: Design,
  outcome: Outcome,
}

export default function App() {
  const route = useRoute()
  const Page = PAGES[route]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-night-950"
      >
        본문으로 건너뛰기
      </a>
      <Nav route={route} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[100svh] bg-night-900" aria-busy="true" />}>
          <Page key={route} />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
