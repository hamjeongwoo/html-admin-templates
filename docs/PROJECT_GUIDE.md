# 프로젝트 지침서

## 목표

이 프로젝트는 순수 HTML, CSS, JavaScript를 중심으로 여러 관리자 HTML 템플릿을 모아 보여주는 정적 사이트를 만든다.

기본 구현은 외부 UI 프레임워크 없이 작성한다. 다만 차트처럼 직접 구현 비용이 크고 템플릿 품질에 직접 영향을 주는 영역은 CDN 기반 차트 라이브러리 사용을 허용한다.

첫 단계에서는 메인 페이지에서 템플릿 목록을 카드 형식으로 보여주고, 각 카드를 클릭하면 해당 템플릿의 데모 페이지로 바로 이동한다.

## 핵심 원칙

- 외부 CSS 프레임워크와 UI 프레임워크는 사용하지 않는다.
- Bootstrap, Tailwind, jQuery, React, Vue 같은 범용 UI/앱 프레임워크는 사용하지 않는다.
- 차트 라이브러리 CDN은 예외적으로 사용할 수 있으며, 기본 차트 라이브러리는 Chart.js로 한다.
- Chart.js를 사용할 때는 CDN URL에 명시 버전을 고정한다.
- 모든 화면은 정적 파일만으로 동작해야 한다.
- 템플릿별 코드는 `templates/` 하위 폴더에 독립적으로 둔다.
- 공통 메인 페이지는 템플릿 목록 데이터를 기준으로 카드 목록을 렌더링한다.
- 템플릿 개수에는 제한을 두지 않는다.
- 새 템플릿의 메인 대시보드 레이아웃은 기존 템플릿과 항상 다르게 설계한다.
- 템플릿이 완성되기 전에는 빈 카드 또는 플레이스홀더 썸네일을 사용한다.
- 템플릿이 완성되면 실제 화면 스크린샷으로 메인 페이지 썸네일을 교체한다.
- 지침서와 기획 문서는 한글 Markdown으로 작성한다.

## 기본 폴더 구조

```text
/
  index.html
  assets/
    css/
    js/
    images/
      placeholders/
      thumbnails/
  data/
    templates.json
  docs/
    PROJECT_GUIDE.md
    MAIN_PAGE_SPEC.md
    TEMPLATE_AUTHORING_GUIDE.md
    DESIGN_REVIEW_CHECKLIST.md
  templates/
    template-one/
      index.html
      login.html
      assets/
        css/
        js/
        images/
      DESIGN_GUIDE.md
    template-two/
      index.html
      login.html
      assets/
        css/
        js/
        images/
      DESIGN_GUIDE.md
```

## 기술 제한

허용:

- HTML
- CSS
- JavaScript
- Chart.js CDN
- 로컬 이미지, 로컬 SVG, 로컬 폰트 파일
- 브라우저 기본 API
- 프로젝트 내부의 공통 CSS/JS 파일

금지:

- npm 패키지 기반 런타임 의존성
- Bootstrap, Tailwind, jQuery, React, Vue 등 외부 프레임워크
- 외부 아이콘 CDN
- 외부 폰트 CDN
- 차트 목적이 아닌 일반 UI 라이브러리 CDN

## 구현 순서

1. 문서와 폴더 구조를 먼저 만든다.
2. 메인 페이지의 데이터 구조를 확정한다.
3. 메인 페이지 카드 목록, 필터, 정렬의 최소 동작을 구현한다.
4. 새 템플릿의 디자인 문서를 작성한다.
5. 각 템플릿을 독립 폴더 안에서 구현한다.
6. 템플릿 완성 후 스크린샷을 생성해 메인 페이지 썸네일로 연결한다.

## 네이밍 규칙

- 폴더명은 영문 소문자와 하이픈을 사용한다.
- 템플릿 폴더명은 템플릿의 성격을 드러내야 한다.
- 예: `finance-dashboard`, `crm-dashboard`, `commerce-admin`
- 공통 파일은 `assets/`에 둔다.
- 템플릿 전용 파일은 해당 템플릿 폴더 안의 `assets/`에 둔다.

## 현재 확정 사항

- 외부 CSS/UI 프레임워크는 사용하지 않는다.
- 차트 라이브러리는 Chart.js CDN을 사용할 수 있다.
- 템플릿 수는 계속 늘어날 수 있으며 고정 제한을 두지 않는다.
- 현재 등록된 템플릿은 `SaaS Dashboard`, `Ecommerce Dashboard`, `AI Claude Dashboard`, `AI Cohere Command`, `Dev Cursor Agent`, `Dev Expo Platform`, `No-code Lovable Studio`, `Security Sentri Portal`다.
- 각 템플릿은 기본으로 로그인 페이지와 대시보드 화면을 포함한다.
- 메인 페이지 카드는 처음에는 빈 화면 또는 플레이스홀더로 표시한다.
- 템플릿 완성 후 실제 스크린샷으로 카드 썸네일을 교체한다.
- 템플릿 클릭 시 상세 페이지 없이 해당 템플릿 데모 페이지로 바로 이동한다.
