# Design System

- [디자인 시스템 문서](#디자인-시스템-문서)
- [디자인 토큰](#디자인-토큰)
- [목업](#목업)
- [공공 디자인 시스템 적용](#공공-디자인-시스템-적용)

<br>

---

### 디자인 시스템 문서

> 디자인 시스템 문서는 색, 글꼴, 간격, 컴포넌트 규격을 정해 둔 문서다.

보통 브랜드 컨셉, 색상 토큰, 타이포, 컴포넌트, 구현 위치를 담는다.

<br>

- 예제 코드: [V01 디자인 가이드](../V01ShopInit/DesignGuide.md) `강의 자료`, [V02 UI/UX 가이드](../V02ShopRules/DOCS/DESIGN/Uiux2026DesignGuide.md) `강의 자료`

---

### 디자인 토큰

> 토큰은 색, 글꼴, 간격 값에 붙인 이름이다.

CSS 변수(`--paper`)로 정의해 쓰고, 라이트와 다크는 같은 이름에 다른 값을 준다.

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

> 목업은 구현 전에 만든 화면 시안이다.

홈, 상품 상세, 장바구니, 결제를 HTML과 png로 두고 AI가 참고하게 한다.

<br>

- 예제 코드: [홈 목업](../V02ShopRules/DOCS/DESIGN/Mockups/01_Home.html), [상품 상세](../V02ShopRules/DOCS/DESIGN/Mockups/02_ProductDetail.html), [장바구니](../V02ShopRules/DOCS/DESIGN/Mockups/03_Cart.html), [결제](../V02ShopRules/DOCS/DESIGN/Mockups/04_Checkout.html)

---

### 공공 디자인 시스템 적용

> 3단계는 공공 디자인 시스템(Egov)의 Figma 스타일을 적용하는 방법이다.

필요한 요소만 가져와 색과 타이포를 쇼핑몰에 맞추고, Figma MCP로 프레임을 읽어 구현한다. 접근성 기준은 유지한다.

<br>

| 항목 | 내용 |
| --- | --- |
| 선별 원칙 | 무엇을 가져오고 무엇을 뺄지 |
| 색, 타이포 매핑 | 원본 토큰 -> 브랜드 토큰 |
| 컴포넌트 규격 | 버튼, 입력, 탐색, 피드백 |
| 목업 목록 | 컴포넌트, 홈, 상품 상세, 장바구니, 결제 |
| 접근성 | 원본 기준 유지 |

<br>

- 예제 코드: [적응 가이드](../V03ShopMcp/DOCS/Egov/DesignGuide.md) `강의 자료`, [토큰 CSS](../V03ShopMcp/DOCS/Egov/Tokens.css), [컴포넌트 목업](../V03ShopMcp/DOCS/Egov/Mockups/01_Components.html)

---
