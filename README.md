# 아비터 (ABITER) — UX/UI 기획 포트폴리오 웹사이트

밤을 함께 건너는 외계인 친구. 「아비터」 UX/UI 기획서(3~14주차 과제 통합본, 95쪽)를 원본 자료로 삼아, 기획 의도와 UX 설계 과정을 하나의 웹사이트로 재구성했습니다.

- 사이트: https://taepi04.github.io/sleep-companion-uxui/
- 실제 서비스: https://taepi04.github.io/myabiter/

## 페이지 구성

| 경로 | 내용 |
| --- | --- |
| `#/` | 메인 — 핵심 카피, 세 가지 핵심, 두 모드, 실적, 기획의 변화, 챕터 목차 |
| `#/overview` | 01 서비스 개요 — 핵심, 서비스 정의, 5대 핵심 가치, 목표와 북극성 |
| `#/research` | 02 리서치와 피벗 — 설문 10명 · FGI 9명, 시사점, 기획 변천, 주차별 흐름 |
| `#/strategy` | 03 전략과 정보 구조 — 필요성, 목표, 설계 원칙, 사용자 흐름, IA, 방법 · 일정 |
| `#/features` | 04 핵심 기능 — 어린이 7개 · 성인 6개 메뉴, 성장 4단계, 접근성, 안전 |
| `#/design` | 05 UI 디자인 — 디자인 방향, 컬러 시스템, 캐릭터, 인터랙션, 와이어프레임 15화면, 기술 |
| `#/outcome` | 06 검증과 성과 — 사용성 테스트(가상 사용자), 실적, 예산 · 자원, 로드맵, 결론 |

## 기술 스택

React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide Icons · Pretendard

## 개발

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 검사 + 프로덕션 빌드 (dist/)
```

`main` 브랜치에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 GitHub Pages로 자동 배포합니다.

## 콘텐츠 원칙

- 모든 내용은 기획서 원문을 바탕으로 하며, 섹션마다 출처 주차를 표시했습니다.
- 14주차 사용성 테스트와 7주차 정성 평가는 원문 그대로 ‘가상 사용자 · 가상 페르소나’로 표시했습니다.
- 기획서에 없는 항목(경쟁 서비스 분석, 별도 페르소나, 여정 지도)은 만들지 않았습니다.
- 이미지(IA 구조도 2종, 와이어프레임 15화면)는 PDF에 들어 있는 원본 그림을 WebP로 변환해 사용했습니다.
