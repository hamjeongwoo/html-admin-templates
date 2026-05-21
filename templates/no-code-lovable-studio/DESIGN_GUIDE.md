# Lovable Studio 관리자 템플릿 디자인 가이드

## 콘셉트

이 템플릿은 no-code app builder와 AI prompt-to-app studio 운영자를 위한 관리자 화면입니다. 첫 화면은 전통적인 좌측 사이드바 대시보드가 아니라, 중앙 프롬프트 작성기와 프로젝트 갤러리가 먼저 보이는 prompt-first studio 레이아웃으로 구성했습니다.

## 색상

- 배경: `#f7f4ed`
- 본문 및 주요 버튼: `#1c1c1c`
- 카드 배경: `#fcfbf8`
- 기본 보더: `#eceae4`
- 인터랙션 보더: `rgba(28, 28, 28, 0.4)`
- 보조 텍스트는 charcoal 기반 opacity 값으로 구성합니다.

## 타이포그래피

- 외부 폰트 CDN을 사용하지 않고 시스템 sans 계열만 사용합니다.
- 헤딩은 최대 `font-weight: 600`을 넘지 않습니다.
- 큰 헤딩에는 Lovable 계열의 부드러운 인상을 위해 약한 negative tracking을 적용합니다.
- 버튼, 탭, 네비게이션 텍스트는 작은 크기에서도 선명하게 보이도록 letter spacing을 추가하지 않습니다.

## 레이아웃

- 상단에는 워크스페이스 바를 두고, 본문은 중앙 정렬된 최대 폭 컨테이너로 구성합니다.
- 메인 히어로는 설명 문구와 프롬프트 작성기를 나란히 배치합니다.
- 주요 통계는 4분할 stats strip으로 빠르게 스캔할 수 있게 배치합니다.
- 프로젝트 갤러리와 notebook-like command section을 같은 행에 배치해 생성 결과와 운영 액션을 동시에 볼 수 있게 합니다.
- 기존 템플릿의 좌측 고정 사이드바 중심 레이아웃과 겹치지 않도록 설계했습니다.

## 네비게이션

- 대메뉴는 Compose, Projects, Prompts, Signals, Members, Settings로 6개입니다.
- Projects 메뉴는 Gallery, Templates, Ship queue, Production, Web apps, Client portals로 이어지는 3depth 이상 구조를 시각적으로 표현합니다.
- 모바일에서는 메뉴 버튼으로 접히며 flyout은 인라인 블록으로 표시됩니다.

## 컴포넌트 규칙

- 카드는 얇은 보더만 사용하고 무거운 그림자를 쓰지 않습니다.
- 액션 pill과 아이콘 버튼은 full-pill radius를 사용합니다.
- 직사각형 주요 버튼은 `6px` radius를 사용합니다.
- 어두운 주요 버튼에는 inset shadow를 적용해 Lovable 계열의 시그니처 질감을 만듭니다.
- 아이콘은 외부 아이콘 CDN 없이 CSS로 만든 단순 형태만 사용합니다.

## 반응형

- 940px 이하에서는 상단 네비게이션을 접고, 주요 그리드는 단일 컬럼으로 전환합니다.
- 640px 이하에서는 통계, 프로젝트 카드, 로그인 보조 패널도 단일 컬럼으로 전환합니다.
- 고정 높이에 의존하지 않고 텍스트가 늘어나도 레이아웃이 깨지지 않도록 grid와 flex 기반으로 구성합니다.
