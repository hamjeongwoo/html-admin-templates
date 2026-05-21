# 이커머스 관리자 대시보드 디자인 지침서

## 템플릿 개요

`ecommerce-dashboard`는 온라인 스토어 운영자가 주문, 매출, 상품, 재고 상태를 빠르게 확인하기 위한 관리자 대시보드 템플릿이다.

이 템플릿은 첨부된 Airbnb 계열 디자인 지침을 관리자 화면에 맞게 변환한다. 핵심은 사진 중심의 상품 카드, 넉넉한 흰색 캔버스, 부드러운 라운드, 단일 포인트 컬러인 Rausch 계열 CTA를 사용하는 것이다.

첫 번째 `SaaS Dashboard`가 차분한 모노톤 SaaS 운영 화면이라면, 두 번째 `Ecommerce Dashboard`는 상품 이미지와 주문 상태가 중심이 되는 사진 주도형 커머스 운영 화면으로 차별화한다.

## 디자인 방향

- 전체 배경은 순백색 캔버스(`#ffffff`)를 사용한다.
- 텍스트는 순수 검정이 아닌 깊은 잉크 색상(`#222222`)을 사용한다.
- 주요 CTA, 검색 버튼, 저장 상태, 핵심 강조에는 Rausch 색상(`#ff385c`)을 사용한다.
- 보조 브랜드 컬러는 만들지 않는다.
- 상품 이미지를 화면의 중요한 시각 요소로 사용한다.
- 카드와 인터랙션 요소는 부드러운 라운드를 사용한다.
- 과한 그림자나 다단계 elevation은 사용하지 않는다.
- 관리자 화면이므로 Airbnb식 여행 UI를 그대로 복제하지 않고, 상품/주문/재고 관리에 맞게 재해석한다.
- 차트 영역은 Chart.js CDN 사용을 허용한다.

## 대상 사용자

- 온라인 쇼핑몰 운영자
- 이커머스 관리자
- 주문 처리 담당자
- 상품/재고 관리자
- 마케팅 또는 매출 분석 담당자

## 핵심 화면

첫 버전에서는 로그인 페이지와 단일 대시보드 화면을 구현한다. 상품 상세, 주문 상세, 결제 관리, 배송 관리 페이지는 포함하지 않는다.

필수 영역:

- 사이드바
- 상단바
- pill 형태 검색/필터 바
- KPI 요약 카드
- 매출 추이 차트
- 최근 주문 목록
- 사진 중심 인기 상품 카드
- 재고 경고 패널

선택 영역:

- 카테고리별 매출 분포
- 채널별 주문 비중
- 반품/환불 알림
- 프로모션 성과 요약

## 레이아웃 구조

데스크톱 기준:

- 좌측 고정 사이드바
- 상단 헤더
- 헤더 아래 pill 형태의 검색/필터 바
- 본문 12컬럼 기반 그리드
- 상단에는 KPI 카드 4개
- 중단에는 매출 추이 차트와 보조 패널
- 하단에는 최근 주문 테이블과 사진 중심 인기 상품 카드

모바일 기준:

- 사이드바는 숨기고 메뉴 버튼으로 연다.
- 검색/필터 바는 단일 pill 버튼처럼 축약한다.
- KPI 카드는 1열로 쌓는다.
- 주문 테이블은 카드형 리스트로 전환한다.
- 상품 이미지는 정사각형 또는 4:5 비율 썸네일로 유지한다.

## 색상 토큰

```css
:root {
  --color-canvas: #ffffff;
  --color-ink: #222222;
  --color-body: #3f3f3f;
  --color-muted: #6a6a6a;
  --color-muted-soft: #929292;
  --color-primary: #ff385c;
  --color-primary-active: #e00b41;
  --color-primary-disabled: #ffd1da;
  --color-surface-soft: #f7f7f7;
  --color-surface-strong: #f2f2f2;
  --color-hairline: #dddddd;
  --color-hairline-soft: #ebebeb;
  --color-border-strong: #c1c1c1;
  --color-success: #008a05;
  --color-warning: #b26a00;
  --color-error: #c13515;
  --color-on-primary: #ffffff;
}
```

## 타이포그래피

외부 폰트 CDN은 사용하지 않는다. Airbnb Cereal을 직접 사용할 수 없으므로 시스템 폰트 스택을 사용한다.

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
```

표현 규칙:

- 관리자 화면의 제목은 22px에서 28px 사이를 기본으로 한다.
- 제목 굵기는 500에서 700 사이를 사용한다.
- 본문은 14px에서 16px을 기본으로 한다.
- 상품명, 주문 번호, 상태 배지는 작은 크기에서도 명확해야 한다.
- 큰 타이포그래피보다 상품 이미지와 카드 그리드가 시각적 무게를 갖도록 한다.

## 형태와 라운드

- 기본 버튼: 8px radius
- 상품 카드 이미지: 14px 안팎 radius
- 검색/필터 바: full pill radius
- 검색 버튼, 저장 버튼, 알림 버튼: 원형
- 카테고리 필터: 32px 안팎의 부드러운 라운드
- 딱딱한 직각 카드와 과한 24px 이상 라운드는 피한다.

## Elevation

기본 화면은 대부분 flat하게 유지한다.

허용하는 그림자는 하나의 약한 shadow tier로 제한한다.

```css
box-shadow:
  rgba(0, 0, 0, 0.02) 0 0 0 1px,
  rgba(0, 0, 0, 0.04) 0 2px 6px,
  rgba(0, 0, 0, 0.10) 0 4px 8px;
```

이 그림자는 검색 바, 드롭다운, hover 성격의 떠 있는 카드, 중요한 상품 카드에만 제한적으로 사용한다.

## 컴포넌트 규칙

### 사이드바

기본 메뉴:

- Overview
- Orders
- Products
- Inventory
- Customers
- Marketing
- Settings

첫 버전은 단일 대시보드 화면이므로 `Overview`만 활성 상태로 표시한다.

사이드바는 흰색 캔버스와 얇은 hairline을 사용한다. 현재 메뉴는 Rausch 배경을 직접 쓰기보다 연한 표면과 Rausch 점 또는 짧은 라인으로 표시한다.

### 상단바

기본 요소:

- 브랜드 또는 스토어명
- 주문/상품 검색 진입점
- 새 상품 버튼 또는 주문 내보내기 버튼
- 알림 버튼
- 사용자 프로필

상단바는 72px에서 80px 높이 안에서 구성한다. 하단에는 1px hairline을 둔다.

### 검색/필터 바

Airbnb식 pill 검색 바를 이커머스 운영 화면에 맞게 재해석한다.

구성:

- Search: 주문 번호, 고객명, 상품명 검색
- Status: 주문 상태 필터
- Date: 기간 필터
- Channel: 판매 채널 필터
- 오른쪽 끝 원형 Rausch 검색 버튼

검색/필터 바는 완전한 pill 형태를 사용하고, 내부 구간은 1px hairline으로 나눈다.

### KPI 카드

기본 KPI:

- 총 매출: 선택 기간 내 총 판매 금액
- 주문 수: 선택 기간 내 주문 건수
- 평균 주문 금액: 주문당 평균 결제 금액
- 재고 경고: 재고 부족 또는 품절 위험 상품 수

KPI 카드는 흰 배경, 얇은 hairline, 14px 안팎의 radius를 사용한다. Rausch는 CTA나 위험 신호에만 제한적으로 사용하고, 모든 지표를 붉게 칠하지 않는다.

### 분석 카드

메인 분석 카드는 `매출 추이 라인 차트`로 구성한다.

- 표시 기간: 최근 6개월 또는 최근 12개월
- 차트 방식: Chart.js 기반 라인 차트
- 보조 정보: 현재 매출, 전월 대비 변화율, 최고 매출 월
- 색상: 메인 라인은 Rausch 또는 잉크 색상을 사용한다.
- 축과 그리드는 연한 hairline 색상을 사용한다.

### 보조 패널

오른쪽 보조 패널은 `재고 경고 패널`과 `카테고리별 매출 분포 카드`로 구성한다.

재고 경고 패널:

- 품절 임박 상품
- 재입고 필요 상품
- 판매 급증 상품
- 장기 미판매 상품

카테고리별 매출 분포:

- Apparel
- Electronics
- Home
- Beauty

분포 시각화는 작은 막대, 도넛 차트, 또는 간단한 비율 리스트로 표현할 수 있다.

### 상품 카드

상품 카드는 Airbnb의 property card 원칙을 이커머스 상품 카드로 변환한다.

구성:

- 정사각형 또는 4:5 비율 상품 이미지
- 14px 안팎의 이미지 corner clipping
- 좌측 상단 floating badge: `Best seller`, `Low stock`, `New`
- 우측 상단 원형 저장/핀 버튼
- 상품명
- 카테고리
- 가격 또는 매출
- 판매 수량

상품 카드에는 이미지가 먼저 보여야 한다. 상품 데이터는 이미지 아래 3~5줄로 정리한다.

### 주문 테이블

- 최근 주문 목록을 표시한다.
- 컬럼은 `Order`, `Customer`, `Status`, `Total`, `Date`를 기본으로 한다.
- 주문 상태는 `Paid`, `Pending`, `Refunded`, `Fulfilled` 같은 pill 배지로 표시한다.
- 별점이나 평점 색상은 노란색을 쓰지 않고 잉크 색상 또는 muted 색상을 사용한다.
- 모바일에서는 주문 카드 리스트로 전환한다.

### 버튼

기본 버튼:

- Rausch 배경
- 흰색 텍스트
- 8px radius
- 48px 높이 기준
- 14px에서 16px 사이의 label

보조 버튼:

- 흰 배경
- 잉크 텍스트
- 1px hairline 또는 ink outline
- 8px radius

원형 아이콘 버튼:

- 저장, 검색, 알림, 닫기 버튼에 사용한다.
- 검색 버튼은 Rausch 배경을 사용한다.
- 저장 버튼의 활성 상태는 Rausch를 사용한다.

### 배지

- `Best seller`, `Low stock`, `New`, `Paid`, `Pending`, `Refunded`, `Fulfilled` 같은 상태에 사용한다.
- floating badge는 흰색 pill과 약한 그림자를 사용한다.
- 위험 상태에는 Rausch 또는 error 색상을 제한적으로 사용한다.

## 반응형 기준

- `744px` 미만: 모바일 레이아웃
- `744px` 이상: 태블릿 레이아웃
- `1128px` 이상: 데스크톱 레이아웃
- `1440px` 이상: 본문 최대 폭을 제한하고 여백을 늘린다.

## 반응형 동작

- 모바일에서는 상단 검색/필터 바를 단일 pill 버튼으로 축약한다.
- 상품 카드는 모바일 1열, 태블릿 2열, 데스크톱 3~4열을 기준으로 한다.
- 주문 테이블은 모바일에서 카드 리스트로 전환한다.
- 사이드바는 모바일에서 숨기고 메뉴 시트로 연다.
- 주요 CTA는 최소 48px 높이를 유지한다.

## 메인 페이지 카드 정보

`data/templates.json`에 사용할 기본 정보:

```json
{
  "id": "ecommerce-dashboard",
  "name": "Ecommerce Dashboard",
  "description": "상품 이미지, 주문, 매출, 재고 상태를 사진 중심 UI로 관리하는 이커머스 관리자 템플릿",
  "status": "designing",
  "tags": ["ecommerce", "dashboard", "orders", "inventory", "photo-led"],
  "thumbnail": "assets/images/placeholders/template-empty.svg",
  "url": "templates/ecommerce-dashboard/index.html"
}
```

## 구현 제외 범위

첫 버전에서는 다음 기능을 구현하지 않는다.

- 상품 상세 페이지
- 주문 상세 페이지
- 실제 결제 연동
- 실제 배송 연동
- 실제 API 연동
- 서버 기반 라우팅
- 데이터 저장
- 지도 기반 UI
- 여행 숙소 예약 UI

## 완료 기준

- 외부 CSS/UI 프레임워크 없이 화면이 열린다.
- Chart.js CDN을 사용할 경우 버전을 고정한다.
- Airbnb 계열 지침의 핵심인 흰 캔버스, Rausch 포인트, pill 검색, 사진 중심 카드, 부드러운 라운드가 반영된다.
- 데스크톱과 모바일에서 레이아웃이 깨지지 않는다.
- 주요 KPI, 매출 차트, 주문 목록, 재고 경고, 인기 상품을 즉시 파악할 수 있다.
- 메인 페이지에서 카드 클릭 시 `templates/ecommerce-dashboard/index.html`로 이동할 수 있다.
- 구현 완료 후 스크린샷을 생성해 메인 페이지 썸네일로 교체할 수 있다.
