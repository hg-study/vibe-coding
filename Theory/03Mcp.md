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

> MCP(Model Context Protocol)는 AI에게 새 도구를 꽂아 주는 표준 규격이다. 기본 상태의 AI는 코드를 읽고 쓰는 일만 하지만, MCP 서버를 붙이면 DB 조회, 브라우저 조작, 문서 검색 같은 일을 직접 한다. Cursor가 JSON으로 MCP 서버(별도 프로그램)에 "어떤 도구가 있는가"를 묻고, 도구 사용을 요청하면 서버가 실행해 결과를 돌려준다. 규칙이 AI가 무엇을 지킬지를 정한다면 MCP는 AI가 무엇을 할 수 있는지를 정한다.

<br>

```
Cursor  --JSON-->  MCP 서버
  "어떤 도구가 있어?" -> 도구 목록
  "이 도구 써줘"      -> 실행 결과
```

---

### 설정 파일

> 프로젝트의 `.cursor/mcp.json`(또는 사용자 전역 설정)에 서버를 등록한다. `command`는 서버를 실행할 명령(`npx`, `node`, `uvx`, `docker`), `args`는 인자, `env`는 환경변수이다. 토큰과 비밀번호는 값을 직접 쓰지 않고 `${이름}` 형태로 연결한다. 등록 후 Cursor 설정의 MCP 항목에서 초록 표시를 확인하거나 채팅에서 사용 가능한 도구를 물어 확인한다.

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

> 문서가 크면 통째로 붙이지 않고, 필요한 부분만 돌려주는 MCP 서버를 만들 수 있다. 서버 코드는 크게 세 덩어리, 도구 목록을 알려 주는 부분, 도구를 실행하는 부분, 연결 부분으로 나뉜다. 가장 중요한 것은 도구의 `description`이다. "언제 써야 하는지"를 적지 않으면 AI가 도구를 두고도 그냥 파일을 열어 버린다.

<br>

| 도구 | 하는 일 |
| --- | --- |
| list_docs | 문서 목록 제공 |
| search_docs | 키워드로 검색해 해당 구간만 제공 |
| get_design_token | CSS 토큰만 골라 제공 |

<br>

- 등록 전에 `node index.js`로 단독 실행해 오류가 없는지 확인한다. 출력 없이 멈춰 있으면 정상이다.
- 같은 방식으로 BN의 API 목록을 알려 주는 서버, FN의 패키지 정보를 알려 주는 서버도 만든다.

---

### 토큰이 필요한 MCP

> Figma, Notion, GitHub처럼 외부 서비스에 연결하는 MCP는 해당 서비스에서 토큰을 발급받아 환경변수로 넣어야 동작한다. Jira와 Confluence는 설정이 까다로워 시연으로 확인했다.

<br>

| 서비스 | 필요한 것 |
| --- | --- |
| Figma | 개인 액세스 토큰 |
| Notion | 통합(Integration) 토큰, 페이지 공유 |
| GitHub | 개인 액세스 토큰(필요 권한만) |

---

### 안전 수칙

> MCP는 AI가 실제로 파일을 바꾸고 DB를 건드릴 수 있게 하므로 권한을 최소로 준다. 토큰은 설정 파일에 직접 쓰지 않고 환경변수로 연결하며 저장소에 올리지 않는다. DB는 읽기 전용으로 시작하고, 파일 시스템은 필요한 폴더로 제한한다. 신뢰할 수 없는 MCP 서버는 코드를 실행하므로 설치하지 않는다.

<br>

- 실습 가이드: [McpGuide.html](../McpGuide.html)
