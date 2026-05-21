# 템플릿 제작 지침서

## 목적

이 문서는 `templates/` 폴더 안에 새 관리자 HTML 템플릿을 추가할 때 따라야 할 제작 규칙을 정의한다.

## 템플릿 기본 구조

각 템플릿은 독립 폴더로 만든다.

```text
templates/
  finance-dashboard/
    index.html
    assets/
      css/
        style.css
      js/
        main.js
      images/
    DESIGN_GUIDE.md
```

## 필수 파일

각 템플릿은 최소한 다음 파일을 가진다.

- `index.html`
- `login.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `DESIGN_GUIDE.md`

## 템플릿 디자인 문서

각 템플릿의 `DESIGN_GUIDE.md`는 한글로 작성한다.

포함해야 할 내용:

- 템플릿 목적
- 대상 사용자
- 주요 화면
- 핵심 컴포넌트
- 레이아웃 구조
- 색상 방향
- 타이포그래피 방향
- 인터랙션 규칙
- 반응형 기준
- 구현 제외 범위

## 레이아웃 차별화 규칙

새 템플릿의 메인 대시보드 화면은 기존 템플릿과 같은 레이아웃을 반복하지 않는다.

여기서 말하는 레이아웃 차별화는 색상, 폰트, 카드 스타일, 버튼 스타일만 다르게 하는 수준이 아니다. 메인 화면의 골격, 내비게이션 위치, 콘텐츠 흐름, 주요 업무 영역의 배치 방식이 명확하게 달라야 한다.

금지되는 반복 패턴:

- `상단 메뉴 + 그 아래 본문 그리드` 구조를 여러 템플릿에서 반복하는 것
- `좌측 사이드바 + 상단바 + 카드형 대시보드` 구조를 여러 템플릿에서 반복하는 것
- `히어로/요약 영역 + KPI 카드 + 차트 + 테이블` 순서를 거의 그대로 반복하는 것
- 디자인 참조만 바꾸고 정보 구조는 같은 상태로 두는 것
- 카드 색상과 radius만 바꿔서 다른 템플릿처럼 보이게 하는 것

반드시 달라야 하는 항목:

- 전체 정보 구조
- 내비게이션 위치와 표현 방식
- KPI 배치 방식
- 차트와 리스트의 상대적 위치
- 보조 패널 구성
- 카드 그리드 비율
- 로그인 페이지의 시각적 구성

새 템플릿을 만들기 전에는 기존 템플릿들의 메인 화면 골격을 먼저 확인하고, 그중 하나와도 같은 골격을 선택하지 않는다.

사용 가능한 서로 다른 레이아웃 예시:

- 좌측 계층형 사이드바 + 중앙 작업대 + 우측 보조 패널
- 상단 메가 메뉴 + full-width product band + rule-separated list
- command palette 중심 split view
- kanban board 중심 운영 화면
- prompt composer 중심 studio layout
- 우측 고정 내비게이션 + 좌측 analytics canvas
- 하단 dock navigation + full-screen monitoring grid
- 3열 command center: queue / active workspace / inspector
- editorial feed + sticky detail inspector
- map/table split control room
- calendar/schedule 중심 운영 레이아웃
- device mockup hero + horizontal workflow lane

예를 들어 기존 템플릿이 `상단 메뉴 + 본문` 구조라면, 다음 템플릿은 단순히 상단 메뉴의 색상만 바꾸지 말고 우측 레일, 하단 dock, 3열 split, kanban, inspector, command palette 등 다른 화면 골격을 선택한다.

동일한 디자인 참조를 사용하더라도 레이아웃은 복제하지 않고, 해당 참조의 색상, 타이포그래피, 표면, 컴포넌트 원칙만 가져와 새로운 화면 구조로 재해석한다.

완료 전 자체 점검:

- 이 템플릿의 화면 골격을 한 문장으로 설명했을 때 기존 템플릿과 같은가?
- 메뉴 위치만 다르고 본문 흐름은 같은가?
- KPI, 차트, 리스트 배치 순서가 기존 템플릿과 거의 같은가?
- 디자인 참조를 제거하고 흑백 wireframe으로 봐도 다른 템플릿처럼 보이는가?
- 모바일에서도 기존 템플릿과 다른 탐색/콘텐츠 흐름이 유지되는가?

위 질문 중 하나라도 기존 템플릿과 같다고 판단되면 레이아웃을 다시 설계한다.

## 메뉴 구조 규칙

각 템플릿의 메인 대시보드 화면에는 대메뉴를 5개 이상 배치한다.

필수 조건:

- 대메뉴는 최소 5개 이상이어야 한다.
- 대메뉴 중 최소 1개는 3depth 이상의 하위 구조를 시각적으로 표현해야 한다.
- 3depth 메뉴는 실제 페이지 이동이 없어도 되지만, 사용자가 정보 구조를 이해할 수 있도록 들여쓰기, 그룹 라벨, 연결선, 펼침 상태, 메가 메뉴, 트리 메뉴 중 하나 이상의 방식으로 표현한다.
- 메뉴 구조는 템플릿 도메인과 어울려야 한다.
- 기존 템플릿과 같은 메뉴 배치 방식을 반복하지 않는다.

예시:

```text
Workspace
  Agents
    Browser control
      Run history
```

```text
Platform
  Deployments
    Environments
      Production
```

## HTML 작성 규칙

- 시맨틱 태그를 우선 사용한다.
- 화면 구조가 명확하게 읽히도록 영역별 클래스를 부여한다.
- 외부 CSS/UI 프레임워크 CDN은 연결하지 않는다.
- 차트 구현이 필요한 경우에만 Chart.js CDN을 연결할 수 있다.
- 템플릿 내부 이동이 필요하면 상대 경로를 사용한다.

## CSS 작성 규칙

- 템플릿별 CSS는 해당 템플릿 폴더 안에 둔다.
- 공통 리셋이나 공통 유틸리티가 필요하면 프로젝트 루트의 `assets/css/`에 둔다.
- 색상, 간격, 그림자, 테두리 값은 CSS 변수로 관리한다.
- 카드, 버튼, 입력 요소는 상태별 스타일을 포함한다.
- 모바일 레이아웃을 반드시 고려한다.

## JavaScript 작성 규칙

- DOM 조작은 브라우저 기본 API로 처리한다.
- 차트 구현에는 Chart.js CDN을 사용할 수 있다.
- Chart.js CDN은 명시 버전을 고정한다.
- 데모 데이터는 템플릿 내부 JS 객체 또는 JSON 파일로 관리한다.
- 복잡한 기능보다 화면 품질과 기본 상호작용을 우선한다.

## 메인 페이지 연결 절차

새 템플릿을 추가할 때는 다음 순서로 처리한다.

1. `templates/{template-id}/` 폴더를 만든다.
2. 필수 파일을 추가한다.
3. `DESIGN_GUIDE.md`를 작성한다.
4. `data/templates.json`에 템플릿 항목을 추가한다.
5. 초기 썸네일은 플레이스홀더로 연결한다.
6. 템플릿 구현이 끝나면 스크린샷을 생성한다.
7. 스크린샷을 `assets/images/thumbnails/{template-id}.png`에 저장한다.
8. `data/templates.json`의 `thumbnail` 값을 실제 스크린샷 경로로 교체한다.
9. 상태를 `ready`로 변경한다.

## 병렬 제작 기준

템플릿은 서로 독립된 폴더에서 구현한다.

병렬로 작업할 때 충돌을 줄이기 위해 다음 파일은 신중하게 수정한다.

- `index.html`
- `data/templates.json`
- `assets/css/` 공통 파일
- `assets/js/` 공통 파일

템플릿 구현자는 가능한 한 자기 템플릿 폴더 안에서만 작업한다.
