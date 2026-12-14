> 강의에서 제공받은 참고 자료입니다.

# Egov 디자인시스템 → FORMA 쇼핑몰 적응 가이드

이 문서는 Figma **style guide + component**(TalkToFigma 채널 연결본)에서  
**쇼핑몰(FORMA)에 필요한 Mockups·패턴만** 선별해 적응한 기준이다.

- 원본: Egov UI/UX 디자인 가이드 컴포넌트 세트
- 대상: `03` FORMA 라이프스타일 셀렉트숍 (React CRA)
- 토큰/Mockups CSS: [`Tokens.css`](./Tokens.css)
- Mockups HTML: [`Mockups/`](./Mockups/)
- 기존 FORMA 가이드: [`../DESIGN/Uiux2026DesignGuide.md`](../DESIGN/Uiux2026DesignGuide.md)

> **관계**  
> `DOCS/DESIGN` = FORMA 브랜드·히어로·벤토 중심 Mockups.  
> `DOCS/Egov` = 공공 디자인시스템의 **접근성·폼·탐색·피드백** 패턴을 커머스에 이식한 레이어.  
> 충돌 시 **화면 비주얼(히어로·상품 타일)** 은 FORMA, **폼·포커스·알림·단계** 는 본 문서를 따른다.

---

## 1. 선별 원칙 (무엇을 가져왔는가)

Figma 페이지 자식 **FRAME 93 + SECTION 6** 중, 쇼핑몰 플로우에 쓰이는 것만 채택했다.

| 채택 | 용도 (쇼핑몰) | 미채택(예시) |
|------|----------------|--------------|
| 헤더·푸터·식별자 | 글로벌 크롬, 로고·유틸 | 공식정부배너 문구 그대로(쇼핑몰에선 선택) |
| 메인메뉴·브레드크럼·페이지네이션·검색 | GNB·경로·목록 | 사이드메뉴(행정 트리) 전체 |
| 버튼·링크 | 담기·주문·결제 CTA | 행정 전용 문구 세트 |
| 짧은/긴 텍스트·셀렉트·날짜·파일 | 배송·옵션·CS | 민원 첨부 전용 장문만 |
| 라디오·체크박스·태그 | 결제수단·동의·필터 | — |
| 단계표시기·스피너 | 장바구니→결제→완료 | — |
| 탭·아코디언·모달·배지·알림·긴급공지 | PDP·공지·확인 모달 | 달력 전체(필요 시 예약만) |
| Color·Typography·Layout SECTION | 토큰 | Icon 전체 세트, 기관 로고 라이브러리 |

---

## 2. 색 · 타이포 매핑

### 2-1. Egov 토큰 (Figma styles)

| 토큰 | Hex | 쇼핑몰 역할 |
|------|-----|-------------|
| `primary/primary-50` | `#246BEB` | 링크, 포커스링, 페이지네이션 current, 정보 배지 |
| `primary/primary-60` | `#1D56BC` | 링크 hover, 강조 텍스트 |
| `primary/primary-5` | `#EFF5FF` | 정보 알림 배경 |
| `gray/gray-90` | `#1D1D1D` | 본문 잉크 |
| `gray/gray-70` | `#555555` | 보조 텍스트 |
| `gray/gray-40`~`10` | `#C6C6C6`~`#F0F0F0` | 보더·면 |
| `system/danger-50` | `#EB003B` | 오류·필수 검증 |
| `system/success-50` | `#008A1E` | 성공 알림 |
| `system/warning-60` | `#98690A` | 주의 |

### 2-2. FORMA 브랜드 (커머스 CTA)

| 토큰 | Hex | 역할 |
|------|-----|------|
| `--mall-brand` | `#0B5F66` | Primary 구매 CTA (담기·주문·결제) |
| `--mall-brand-hover` | `#084A50` | CTA hover |
| `--mall-brand-soft` | `#E6F3F4` | Tonal/Secondary 버튼 |
| `--mall-accent` | `#E24B3B` | 할인율·긴급 |

**규칙:** 화면당 **구매 Primary CTA는 제이드 1개**. Egov 블루(`btn-gov`)는 문서·외부 공공 링크·포커스에만.

### 2-3. 타이포 (Pretendard GOV → Pretendard)

| Figma 스타일 | 크기 | 사용 |
|--------------|------|------|
| Title L 700 | 21px | 섹션 제목 |
| Body M 400/700 | 17px | 본문·상품명 |
| Label S | 15px | 버튼·라벨·네비 |
| Detail S | 13px | 캡션·브레드크럼·푸터 |

웹폰트: Pretendard (GOV와 동일 패밀리 계열). 최소 본문 **15px 이상**.

---

## 3. 컴포넌트 규격 (쇼핑몰 매핑)

### 버튼

| 종류 | 클래스 | 용도 |
|------|--------|------|
| Solid Primary | `.btn-primary` | 담기·주문·결제 |
| Tonal | `.btn-tonal` | 위시·보조 |
| Outline | `.btn-outline` | 계속 쇼핑·닫기 |
| Text | `.btn-text` | 취소·삭제 |
| Gov Solid | `.btn-gov` | 공공 primary 참고용 |

크기: `btn-lg` 56 / 기본 48 / `btn-sm` 40. 모서리 **6px**(필 금지).  
Disabled: gray-20 배경.

### 입력·선택

- 높이 48px, 라벨 **항상 노출**
- 포커스: `outline 2px primary-50`
- 오류: 보더 danger + 필드 아래 문구
- 체크/라디오: `accent-color: primary-50`, 터치 20×20 이상

### 탐색

- **브레드크럼**: 홈 / 카테고리 / 현재
- **페이지네이션**: current = primary-50
- **탭**: 하단 3px primary (상품정보·배송·리뷰)
- **단계표시기**: 장바구니 → 결제 → 완료 (current/done = mall-brand 보더)

### 피드백·레이아웃

- 배지: SALE(accent) · NEW(brand-soft) · 정보(primary-5)
- 알림: info / success / danger 면색
- 아코디언: 배송·교환 FAQ
- 모달: 담기 완료 확인 (Primary + Outline)

---

## 4. 화면 Mockups 목록

| 파일 | 화면 | 가져온 패턴 |
|------|------|-------------|
| [`Mockups/01_Components.html`](./Mockups/01_Components.html) | 컴포넌트 갤러리 | 버튼·입력·배지·알림·탭·아코디언·모달·컬러 |
| [`Mockups/02_Home.html`](./Mockups/02_Home.html) | 홈 | 헤더·검색·GNB·배지·상품그리드·페이지네이션 |
| [`Mockups/03_ProductDetail.html`](./Mockups/03_ProductDetail.html) | PDP | 브레드크럼·셀렉트·CTA·탭·아코디언·알림 |
| [`Mockups/04_Cart.html`](./Mockups/04_Cart.html) | 장바구니 | 단계표시기·수량·요약·체크박스 |
| [`Mockups/05_Checkout.html`](./Mockups/05_Checkout.html) | 결제 | 입력서식·라디오·동의 체크·단계·결제 CTA |

로컬 확인: 파일을 브라우저로 연다 (상대경로 `../Tokens.css`).

---

## 5. Figma 원본 대응표 (선별 프레임)

| 쇼핑몰 용도 | Figma 프레임(예시) |
|-------------|-------------------|
| 헤더 | `아이덴티티>헤더`, `헤더` |
| 푸터 | `아이덴티티>푸터` |
| 버튼 | `액션>버튼`, `버튼` |
| 링크 | `액션>링크` |
| 검색·메뉴 | `탐색>메인 메뉴`, `페이지 내 검색` |
| 브레드크럼 | `탐색>브레드크럼` |
| 페이지네이션 | `탐색>페이지네이션` |
| 입력 | `입력>짧은/긴 텍스트`, `날짜`, `파일업로드` |
| 셀렉트 | `선택>셀렉트` |
| 체크·라디오 | `선택>체크박스`, `선택>라디오버튼` |
| 단계·스피너 | `피드백>단계 표시기`, `피드백>스피너` |
| 탭·모달·아코디언 | `레이아웃/표현>*` |
| 배지·긴급공지 | `레이아웃/표현>배지`, `긴급 공지` |
| 토큰 | SECTION `Color`, `Typography`, `Layout` |

---

## 6. 접근성 (Egov 기준 유지)

- [ ] 본문 대비 4.5:1 이상
- [ ] 포커스 링 제거 금지 (`:focus-visible`)
- [ ] 터치 타깃 40×40 이상 (수량·페이지네이션)
- [ ] 라벨·오류 문구를 placeholder만으로 대체하지 않음
- [ ] Tab만으로 담기→주문→결제 가능

---

## 7. FN 구현 시 메모

| 항목 | 권장 |
|------|------|
| CSS | `Tokens.css` 변수를 `FN/src`에 부분 동기화하거나 import |
| CTA | 기존 FORMA `--color-brand` 유지 = `--mall-brand` |
| 링크/포커스 | `--egov-primary-50` 도입 가능 |
| 범위 | 전 화면 Egov 룩으로 덮지 말 것 — **폼·체크아웃·알림** 우선 |

---

## 8. 변경 이력

| 날짜 | 내용 |
|------|------|
| 2026-07-28 | TalkToFigma 연결본 기준 폴더·토큰·Mockups 5종·본 가이드 최초 작성 |
