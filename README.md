# HTML Admin Template Gallery

순수 HTML, CSS, JavaScript 기반의 관리자 템플릿 갤러리 프로젝트입니다.

메인 페이지에서 여러 관리자 템플릿을 카드 형태로 확인하고, 각 템플릿의 대시보드 또는 로그인 화면으로 바로 이동할 수 있습니다.

> 이 프로젝트의 문서, 구조, 메인 페이지, 템플릿 구현은 AI가 처음부터 끝까지 작성했습니다.

## 특징

- 외부 UI 프레임워크 없이 정적 HTML/CSS/JS로 구성
- 템플릿별 독립 폴더 구조
- 템플릿별 디자인 지침서 포함
- 로그인 페이지와 대시보드 페이지 기본 제공
- Chart.js CDN은 차트가 필요한 경우에만 버전 고정으로 사용
- 메인 페이지는 `data/templates.json`을 기준으로 템플릿 목록 렌더링
- 템플릿 완성 전에는 플레이스홀더 썸네일 사용
- 템플릿 완성 후 실제 스크린샷으로 썸네일 교체 가능

## 실행 방법

정적 파일이므로 로컬 서버만 실행하면 됩니다.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

브라우저에서 아래 주소를 엽니다.

```text
http://127.0.0.1:8000/
```

## 현재 템플릿

- SaaS Dashboard
- Ecommerce Dashboard
- AI Claude Dashboard
- AI Cohere Command
- Dev Cursor Agent
- Dev Expo Platform
- No-code Lovable Studio
- Security Sentri Portal

## 폴더 구조

```text
/
  index.html
  README.md
  assets/
    css/
    js/
    images/
  data/
    templates.json
  docs/
    PROJECT_GUIDE.md
    MAIN_PAGE_SPEC.md
    TEMPLATE_AUTHORING_GUIDE.md
    DESIGN_REVIEW_CHECKLIST.md
  templates/
    {template-id}/
      index.html
      login.html
      assets/
        css/
        js/
      DESIGN_GUIDE.md
```

## 템플릿 제작 규칙

새 템플릿은 `templates/{template-id}/` 하위에 독립적으로 작성합니다.

필수 파일:

- `index.html`
- `login.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `DESIGN_GUIDE.md`

새 템플릿을 추가할 때는 `data/templates.json`에 항목을 추가해야 메인 페이지 목록에 표시됩니다.

## 레이아웃 규칙

템플릿 개수에는 제한이 없습니다.

단, 새 템플릿의 메인 대시보드 화면은 기존 템플릿과 같은 레이아웃을 반복하면 안 됩니다. 색상, 폰트, 카드 스타일만 바꾸는 것은 다른 레이아웃으로 보지 않습니다.

각 템플릿은 다음 조건을 만족해야 합니다.

- 대메뉴 5개 이상
- 대메뉴 중 최소 1개는 3depth 이상 표현
- 기존 템플릿과 다른 메인 화면 골격
- 로그인 페이지 포함
- 템플릿별 한글 디자인 지침서 포함

## 기술 제한

허용:

- HTML
- CSS
- JavaScript
- Chart.js CDN
- 로컬 이미지, 로컬 SVG
- 브라우저 기본 API

금지:

- Bootstrap, Tailwind, React, Vue, jQuery 등 외부 UI/앱 프레임워크
- 외부 아이콘 CDN
- 외부 폰트 CDN
- npm 기반 런타임 의존성

## 문서

자세한 제작 기준은 `docs/` 폴더의 문서를 참고합니다.

- `docs/PROJECT_GUIDE.md`
- `docs/MAIN_PAGE_SPEC.md`
- `docs/TEMPLATE_AUTHORING_GUIDE.md`
- `docs/DESIGN_REVIEW_CHECKLIST.md`
