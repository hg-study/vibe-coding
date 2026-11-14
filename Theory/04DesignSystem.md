# Design System

- [디자인 시스템 문서](#디자인-시스템-문서)
- [디자인 토큰](#디자인-토큰)
- [목업](#목업)
- [공공 디자인 시스템 적용](#공공-디자인-시스템-적용)

<br>

---

### 디자인 시스템 문서

> AI에게 화면을 맡길 때는 "예쁘게"라는 말 대신 색, 글꼴, 간격, 컴포넌트 규격을 문서로 정해 주어야 결과가 일관된다. 패션 쇼핑몰의 디자인 가이드는 브랜드 컨셉(차분함과 절제), 색상 토큰, 타이포, 컴포넌트, 실제 구현 위치를 한 문서에 담는다. 규칙과 연결해 두면 FN 작업 때 AI가 이 문서를 먼저 읽는다.

<br>

- 예제 코드: [V01 디자인 가이드](../V01ShopInit/DesignGuide.md), [V02 UI/UX 가이드](../V02ShopRules/DOCS/DESIGN/Uiux2026DesignGuide.md)

---

### 디자인 토큰

> 토큰은 색, 글꼴, 간격 같은 디자인 값에 붙인 이름이다. CSS 변수(`--paper` 등)로 정의하고 컴포넌트에서는 값을 직접 쓰지 않고 토큰 이름을 사용한다. 라이트와 다크 모드는 같은 이름에 다른 값을 주어 전환한다. hex 값을 직접 쓰면 화면마다 색이 어긋나고 테마를 바꾸기 어렵다.

<br>

```css
:root { --paper: #FFFFFF; }
@media (prefers-color-scheme: dark) { :root { --paper: #15160F; } }
body { background: var(--paper); }
```

<br>

- 예제 코드: [목업 토큰 CSS](../V02ShopRules/DOCS/DESIGN/MockupTokens.css)

---

### 목업

> 목업은 구현 전에 화면을 HTML과 이미지로 미리 만든 시안이다. 홈, 상품 상세, 장바구니, 결제 화면을 만들어 두고 AI가 이를 보고 같은 모양으로 React 컴포넌트를 구현하게 한다. 이미지(png)는 눈으로 확인하는 용도, HTML은 구조와 스타일 참고용이다.

<br>

- 예제 코드: [홈 목업](../V02ShopRules/DOCS/DESIGN/Mockups/01_Home.html), [상품 상세](../V02ShopRules/DOCS/DESIGN/Mockups/02_ProductDetail.html), [장바구니](../V02ShopRules/DOCS/DESIGN/Mockups/03_Cart.html), [결제](../V02ShopRules/DOCS/DESIGN/Mockups/04_Checkout.html)

---

### 공공 디자인 시스템 적용

> 3단계에서는 공공 디자인 시스템(Egov)의 Figma 스타일을 쇼핑몰에 맞게 가져와 적용했다. 모든 요소를 쓰지 않고 선별 원칙을 세워 필요한 것만 가져오고, 색과 타이포를 쇼핑몰 브랜드(커머스 CTA 색)로 매핑하고, 버튼, 입력, 탐색, 피드백 같은 컴포넌트 규격을 쇼핑몰 화면에 대응시킨다. 접근성 기준은 원본 기준을 유지한다. Figma MCP로 원본 프레임을 읽어 구현한다.

<br>

| 항목 | 내용 |
| --- | --- |
| 선별 원칙 | 무엇을 가져오고 무엇을 뺄지 |
| 색, 타이포 매핑 | 원본 토큰 -> 브랜드 토큰 |
| 컴포넌트 규격 | 버튼, 입력, 탐색, 피드백 |
| 목업 목록 | 컴포넌트, 홈, 상품 상세, 장바구니, 결제 |
| 접근성 | 원본 기준 유지 |

<br>

- 예제 코드: [적응 가이드](../V03ShopMcp/DOCS/Egov/DesignGuide.md), [토큰 CSS](../V03ShopMcp/DOCS/Egov/Tokens.css), [컴포넌트 목업](../V03ShopMcp/DOCS/Egov/Mockups/01_Components.html)

---
