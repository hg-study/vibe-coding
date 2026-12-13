# MCP

- [MCP란](#mcp란)
- [설정 파일](#설정-파일)
- [설정한 서버](#설정한-서버)
- [직접 만드는 MCP](#직접-만드는-mcp)
- [토큰이 필요한 MCP](#토큰이-필요한-mcp)
- [안전 수칙](#안전-수칙)

<br>

---

### MCP란

> MCP(Model Context Protocol)는 AI에게 새 도구를 연결하는 표준 규격이다.

MCP 서버를 붙이면 DB 조회, 브라우저 조작, 문서 검색을 AI가 한다. Cursor가 서버에 도구 목록을 묻고, 요청한 도구의 결과를 받는다.

<br>

```
Cursor  --JSON-->  MCP 서버
  "어떤 도구가 있어?" -> 도구 목록
  "이 도구 써줘"      -> 실행 결과
```

---

### 설정 파일

> `.cursor/mcp.json`이나 전역 설정에 서버를 등록한다.

| 키 | 값 |
| --- | --- |
| `command` | 실행 명령(`npx`, `node`, `uvx`, `docker`) |
| `args` | 인자 |
| `env` | 환경변수, 토큰은 `${이름}`으로 |

설정의 MCP 항목에 초록 표시가 뜨면 연결된 것이다.

<br>

| 증상 | 확인 |
| --- | --- |
| 서버가 안 뜸 | 경로를 절대경로로 썼는지 |
| 여전히 안 뜸 | Cursor를 껐다 켬 |
| JSON 오류 | 쉼표와 중괄호, 마지막 항목 뒤 쉼표 |
| Windows에서만 안 됨 | `cmd /c npx ...`로 감쌈 |

<br>

- 예제 코드: [mcp.json](../V03ShopMcp/.cursor/mcp.json), [.env.example](../V03ShopMcp/.env.example)

---

### 설정한 서버

| 서버 | 도구 | 용도 |
| --- | --- | --- |
| filesystem | `@modelcontextprotocol/server-filesystem` | 지정한 폴더 안에서만 파일 읽기와 쓰기 |
| mysql | `@benborla29/mcp-server-mysql` | DB 조회. 비밀번호는 `${MYSQL_PASS}`, 입력, 수정, 삭제는 `false`로 막아 읽기 전용 |
| TalkToFigma | `cursor-talk-to-figma-mcp` | Figma 디자인을 읽어 화면 구현에 사용 |
| playwright | `@playwright/mcp` | 브라우저를 직접 조작해 화면 확인과 테스트 |

---

### 직접 만드는 MCP

> 문서가 크면 필요한 부분만 돌려주는 MCP 서버를 직접 만드는 방법이다.

서버는 도구 목록, 도구 실행, 연결 부분으로 이루어진다. 도구의 `description`에는 언제 쓰는지 적는다.

<br>

| 도구 | 하는 일 |
| --- | --- |
| list_docs | 문서 목록 제공 |
| search_docs | 키워드로 검색해 해당 구간만 제공 |
| get_design_token | CSS 토큰만 골라 제공 |

<br>

- `node index.js`로 먼저 실행해 본다. 출력 없이 멈춰 있으면 정상이다.
- BN의 API 목록, FN의 패키지 정보를 알려 주는 서버도 같은 방법으로 만들 수 있다.

---

### 토큰이 필요한 MCP

> Figma, Notion, GitHub MCP는 토큰을 환경변수로 넣어야 한다. Jira와 Confluence는 설정이 까다롭다.

<br>

| 서비스 | 필요한 것 |
| --- | --- |
| Figma | 개인 액세스 토큰 |
| Notion | 통합(Integration) 토큰, 페이지 공유 |
| GitHub | 개인 액세스 토큰(필요 권한만) |

---

### 안전 수칙

> MCP는 AI가 파일과 DB를 바꿀 수 있어 권한을 최소로 준다.

- 토큰은 환경변수로 연결하고 저장소에 올리지 않음
- DB는 읽기 전용, 파일은 필요한 폴더만
- 믿을 수 없는 서버는 설치하지 않음

<br>


<br>

- 실습 가이드: [McpGuide.html](../McpGuide.html)
