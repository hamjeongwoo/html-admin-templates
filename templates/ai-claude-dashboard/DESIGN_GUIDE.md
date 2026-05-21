# Claude Ops Workspace 디자인 가이드

## 콘셉트

이 템플릿은 AI assistant operations, model monitoring, agent workflow admin을 위한 warm editorial 관리자 화면이다. 차갑고 기술적인 콘솔보다 문서 편집실에 가까운 분위기를 목표로 하며, Claude/Anthropic 계열의 따뜻한 크림 배경과 코랄 포인트, 어두운 제품 패널을 조합한다.

## 색상

- 배경 캔버스: `#faf9f5`
- 기본 잉크: `#141413`
- 주요 액션 코랄: `#cc785c`
- 어두운 제품 표면: `#181715`
- 밝은 카드 크림: `#efe9de`
- 보조 텍스트: `#6d675f`
- 상태 보조색: 세이지 `#7e8a73`, 골드 `#b99855`

## 타이포그래피

- Display 텍스트는 외부 폰트 없이 `Georgia`, `"Times New Roman"`, `serif`를 사용한다.
- 본문과 UI 컨트롤은 시스템 sans-serif 스택을 사용한다.
- 글자 간격은 과하게 좁히지 않고, 큰 제목은 문학적이고 편집적인 인상을 주도록 낮은 굵기와 큰 행간을 유지한다.

## 레이아웃

- 좌측에는 넓은 계층형 사이드바를 둔다.
- 중앙에는 cream editorial content 영역을 배치한다.
- 우측에는 dark product mockup 또는 code window를 배치해 AI 제품 관리자 템플릿의 핵심 시각 요소로 사용한다.
- 메뉴는 최소 3depth 이상이 보이도록 구성한다. 예: `Workspace > Agents > Browser control > Run history`.
- 카드 반경은 8px 이하로 유지해 과하게 둥근 SaaS 느낌을 피한다.

## 주요 컴포넌트

- KPI 카드: 모델 사용량, 토큰 비용, 에이전트 성공률, 안전성 검토 수치를 보여준다.
- 모델 텔레메트리 차트: Chart.js 4.4.7 CDN 고정 버전을 사용한다.
- Active runs 리스트: 에이전트 워크플로우 상태와 진행률을 관리한다.
- Dark product panel: 코드 창, 정책 스니펫, 안전성 로그를 담는다.
- 로그인 카드: 대시보드와 같은 cream/coral/dark 분위기를 유지하며 SSO-ready 운영 콘솔 느낌을 준다.

## 구현 규칙

- 순수 HTML, CSS, JavaScript만 사용한다.
- 외부 UI 프레임워크, 폰트 CDN, 아이콘 CDN은 사용하지 않는다.
- 아이콘이 필요한 경우 텍스트 심볼 또는 CSS 기반 표시만 사용한다.
- 반응형에서는 사이드바, 본문, 우측 패널이 세로로 쌓이도록 한다.
- 다른 템플릿과 구분되도록 warm editorial AI workspace 정체성을 유지한다.
