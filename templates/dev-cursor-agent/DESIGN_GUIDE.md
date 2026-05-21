# Cursor Agent Console 디자인 가이드

## 콘셉트

Cursor 계열의 개발자 브랜드 감성을 기반으로 한 AI 코딩 에이전트 관리자 템플릿이다. 좌측 사이드바 중심의 일반 관리자 화면이나 상단 메가 메뉴형 제품 대시보드와 겹치지 않도록, 상단 compact nav, 중앙 IDE mockup timeline, 우측 command palette rail, 하단 code review/PR queue 구조를 사용한다.

## 색상

- Canvas: `#f7f7f4`
- Ink: `#26251e`
- Muted text: `#706f67`
- Hairline: `#d8d6cd`
- Paper: `#fffffb`
- Cursor Orange: `#f54e00`

`#f54e00`은 wordmark, 로그인 CTA, 핵심 CTA에만 희소하게 사용한다. 일반 상태, 패널, 표, 명령 목록은 ink와 hairline 중심으로 구성해 그림자 없이 깊이를 만든다.

## 타이포그래피

- Display heading은 font-weight 400, negative tracking을 적용한다.
- 시스템 sans-serif를 기본으로 사용하고, 코드 표면과 명령어는 JetBrains Mono가 설치된 환경을 우선하되 system monospace fallback을 둔다.
- 외부 폰트 CDN은 사용하지 않는다.

## 레이아웃

- 메인 대시보드는 3개 층으로 구성한다.
- 첫 번째 층은 compact nav와 큰 editorial hero이다.
- 두 번째 층은 중앙 IDE mockup과 우측 command palette rail이다.
- 세 번째 층은 PR review queue와 codebase ledger이다.
- 대메뉴는 Mission, Codebase, Agents, Reviews, Deployments, Settings로 6개를 제공한다.
- Codebase 메뉴는 Repository graph, Service map, API surface로 이어지는 3depth 이상 구조를 시각적으로 표현한다.

## 컴포넌트

- 패널은 `1px` hairline border만 사용하고 drop shadow는 사용하지 않는다.
- Agent timeline pill 색상은 timeline 내부에서만 사용한다.
  - thinking: `#dfa88f`
  - grep: `#9fc9a2`
  - read: `#9fbbe0`
  - edit: `#c0a8dd`
  - done: `#c08532`
- Command palette는 검색 입력, 명령 버튼, 제한 슬라이더로 구성한다.
- Login 화면은 editorial copy, code surface, operator form의 2열 구조로 만든다.

## 구현 원칙

- 순수 HTML, CSS, JavaScript만 사용한다.
- 외부 UI 프레임워크, 아이콘 CDN, 폰트 CDN은 사용하지 않는다.
- Chart.js는 사용하지 않았으며, 필요 시 `https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js` 고정 버전만 허용한다.
- 반응형에서는 nav가 접히고 IDE mockup, timeline, command palette가 단일 컬럼으로 재배치된다.
