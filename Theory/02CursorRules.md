# Cursor Rules

- [규칙 파일](#규칙-파일)
- [규칙 타입](#규칙-타입)
- [실행 모드 규칙](#실행-모드-규칙)
- [영역별 규칙](#영역별-규칙)
- [컨텍스트에서 제외](#컨텍스트에서-제외)
- [자주 하는 실수](#자주-하는-실수)

<br>

---

### 규칙 파일

> 규칙은 AI가 매번 따라야 할 지침을 `.cursor/rules/이름.mdc` 파일에 적어 두는 기능이다. 파일 맨 위 `---` 두 줄 사이(frontmatter)에 언제 적용할지를 적고, 아래에 마크다운으로 규칙을 쓴다. 규칙 파일은 저절로 생기지 않으므로 직접 만들거나 Cursor 메뉴, 채팅 명령(`/Generate Cursor Rules`)으로 만든다. AI가 만든 규칙은 경로가 틀리거나 문서를 통째로 복붙하는 경우가 많아 반드시 열어서 확인한다.

<br>

```
---
description: BN(Spring) 코드 규칙
globs: BN/**
alwaysApply: false
---

# BN 규칙
- Controller에 비즈니스 로직 금지. Service로 뺀다.
```

---

### 규칙 타입

> 네 가지 타입은 같은 `.mdc` 파일이며 설정값만 다르다. 모든 규칙을 항상 켜면 관련 없는 작업에도 규칙이 끼어들어 토큰을 쓰고 결과가 흐려지므로, 범위를 가장 좁게 잡는 것이 원칙이다.

<br>

| 타입 | 설정 | 켜지는 때 | 예 |
| --- | --- | --- | --- |
| Always | `alwaysApply: true` | 매번 | 시크릿 금지, 커밋 형식 |
| Auto Attached | `globs: 경로/**` | 그 경로의 파일을 다룰 때 | 프런트 규칙, 백엔드 규칙 |
| Agent Requested | `description`만 | AI가 필요하다고 판단할 때 | DB 마이그레이션 절차 |
| Manual | 모두 비움 | `@규칙명`으로 부를 때 | 배포 전 체크리스트 |

<br>

```
이 규칙, 모든 작업에서 지켜야 하나?
  예 -> Always (짧게)
  아니오 -> 특정 폴더면 Auto Attached, 특정 상황이면 Agent Requested, 내가 부를 때만이면 Manual
```

---

### 실행 모드 규칙

> 전역 규칙(`project-rules.mdc`)은 루트 `.env`의 `APP_MODE`를 먼저 읽어 프런트 확인 방식을 정한다. 개발 모드에서는 FN을 Docker로 띄우지 않고 `npm start`(HMR)로 확인하고, 운영 모드에서는 `docker compose up --build -d`로 전체를 띄운다. `.env`에는 시크릿을 넣지 않고 템플릿(`.env.example`)만 커밋한다. 이 파일은 비밀이 아닌 실행 모드 값만 담는다.

<br>

| APP_MODE | 확인 방법 | API 주소 |
| --- | --- | --- |
| development | `npm start`, localhost:3000 | `http://localhost:8080` |
| production | `docker compose up --build -d` | `/bn`(nginx 프록시) |

<br>

- 예제 코드: [project-rules.mdc](../V02ShopRules/.cursor/rules/project-rules.mdc), [.env.example](../V02ShopRules/.env.example), [commit-rules.mdc](../V02ShopRules/.cursor/rules/commit-rules.mdc)

---

### 영역별 규칙

> 백엔드 규칙은 `globs: BN/**`로 BN 파일을 다룰 때만 붙고, 프런트 규칙은 `FN/**`에서만 붙는다. 백엔드는 컨트롤러에 비즈니스 로직을 넣지 않고 서비스로 분리하며 예외는 공통 핸들러에서 처리하고 시크릿을 설정 파일에 직접 쓰지 않는다. 프런트는 작업 전에 디자인 가이드, 토큰 CSS, 목업을 먼저 확인한다. 커밋 규칙은 코드를 고치기 전에 접두사 브랜치를 만들고, 커밋과 푸시, PR은 사용자가 요청할 때만 실행하게 한다.

<br>

| 규칙 | 적용 | 핵심 |
| --- | --- | --- |
| bn-rule | `BN/**` | 서비스 분리, 공통 예외 처리, 시크릿 금지 |
| fn-design | `FN/**` | 디자인 가이드, 토큰, 목업 우선 |
| commit-rules | 항상 | 브랜치 먼저, Git 쓰기는 요청 시에만 |
| project-rules | 항상 | APP_MODE, 보안, 범위 제한 |

<br>

- 예제 코드: [bn-rule.mdc](../V02ShopRules/.cursor/rules/bn-rule.mdc), [fn-design.mdc](../V02ShopRules/.cursor/rules/fn-design.mdc)
- 실습 가이드: [RulesetGuide.html](../RulesetGuide.html)

---

### 컨텍스트에서 제외

> `.cursorignore`에 적은 경로는 Cursor가 인덱싱하지 않고 Agent 컨텍스트에도 넣지 않는다. 의존성 폴더(`node_modules`), 빌드 결과, 환경 파일, 로그처럼 AI가 볼 필요가 없거나 보면 안 되는 것을 제외해 토큰을 아끼고 비밀 노출을 막는다. 문법은 `.gitignore`와 같다.

<br>

- 예제 코드: [.cursorignore](../V02ShopRules/.cursorignore)

---

### 자주 하는 실수

| 실수 | 바로잡기 |
| --- | --- |
| 확장자를 `.md`로 만듦 | 규칙 파일은 `.mdc` |
| 폴더명에 점을 빼먹음 | `.cursor/`처럼 앞에 점 |
| `---` 줄을 빼먹음 | 설정은 `---` 두 줄 사이 |
| 문서를 통째로 복붙 | 짧게 쓰고 경로만 가리킴 |
| 전부 `alwaysApply: true` | 꼭 필요한 것만 Always |
