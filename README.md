## Vibe Coding

### 목차

- [Cursor Basics](#cursor-basics)
- [Cursor Rules](#cursor-rules)
- [MCP](#mcp)
- [Design System](#design-system)

<br>

---

### 바이브 코딩과 Cursor 기초
- [Cursor Basics 이론](./Theory/01CursorBasics.md)
    - [V01 compose 파일](./V01ShopInit/docker-compose.yml)
    - [상품 컨트롤러](./V01ShopInit/BN/src/main/java/com/example/demo/Controller/ProductController.java)
    - [상품 초기 데이터](./V01ShopInit/BN/src/main/java/com/example/demo/Config/ProductDataSeeder.java)
    - [PROJECT_RULE.md](./V01ShopInit/PROJECT_RULE.md)
    - [GITBASE.md](./V01ShopInit/GITLOGS/GITBASE.md)
    - 바이브 코딩으로 만든 쇼핑몰: [화면 코드](./V01ShopInit/FN/src), [서버 코드](./V01ShopInit/BN/src)

### Cursor 규칙 파일
- [Cursor Rules 이론](./Theory/02CursorRules.md)
    - [project-rules.mdc](./V02ShopRules/.cursor/rules/project-rules.mdc)
    - [.env.example](./V02ShopRules/.env.example)
    - [commit-rules.mdc](./V02ShopRules/.cursor/rules/commit-rules.mdc)
    - [bn-rule.mdc](./V02ShopRules/.cursor/rules/bn-rule.mdc)
    - [fn-design.mdc](./V02ShopRules/.cursor/rules/fn-design.mdc)
    - [.cursorignore](./V02ShopRules/.cursorignore)

### MCP로 AI에 도구 연결
- [MCP 이론](./Theory/03Mcp.md)
    - [mcp.json](./V03ShopMcp/.cursor/mcp.json)
    - [.env.example](./V03ShopMcp/.env.example)

### 디자인 시스템 문서
- [Design System 이론](./Theory/04DesignSystem.md)
    - [V01 디자인 가이드](./V01ShopInit/DesignGuide.md) `강의 자료`
    - [V02 UI/UX 가이드](./V02ShopRules/DOCS/DESIGN/Uiux2026DesignGuide.md) `강의 자료`
    - [목업 토큰 CSS](./V02ShopRules/DOCS/DESIGN/MockupTokens.css)
    - [홈 목업](./V02ShopRules/DOCS/DESIGN/Mockups/01_Home.html)
    - [상품 상세](./V02ShopRules/DOCS/DESIGN/Mockups/02_ProductDetail.html)
    - [장바구니](./V02ShopRules/DOCS/DESIGN/Mockups/03_Cart.html)
    - [결제](./V02ShopRules/DOCS/DESIGN/Mockups/04_Checkout.html)
    - [적응 가이드](./V03ShopMcp/DOCS/Egov/DesignGuide.md) `강의 자료`
    - [토큰 CSS](./V03ShopMcp/DOCS/Egov/Tokens.css)
    - [컴포넌트 목업](./V03ShopMcp/DOCS/Egov/Mockups/01_Components.html)
