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

> 규칙은 `.cursor/rules/이름.mdc`에 적어 AI가 매번 따르게 하는 지침이다.

- 맨 위 `---` 사이에 적용 조건, 아래에 마크다운 규칙
- 직접 만들거나 Cursor 메뉴, `/Generate Cursor Rules`로 생성
- AI가 만든 규칙은 경로와 내용을 확인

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

> 규칙 타입은 네 가지이며 설정값만 다르다. 적용 범위는 가장 좁게 잡는다.

<br>

| 타입 | 설정 | 켜지는 때 | 예 |
| --- | --- | --- | --- |
| Always | `alwaysApply: true` | 매번 | 시크릿 금지, 커밋 형식 |
| Auto Attached | `globs: 경로/**` | 그 경로의 파일을 다룰 때 | 프런트 규칙, 백엔드 규칙 |
| Agent Requested | `description`만 | AI가 필요하다고 판단할 때 | DB 마이그레이션 절차 |
| Manual | 모두 비움 | `@규칙명`으로 부를 때 | 배포 전 체크리스트 |

<br>

---

### 실행 모드 규칙

> `project-rules.mdc`는 루트 `.env`의 `APP_MODE`로 프런트 확인 방식을 정한다.

| 모드 | 확인 방법 |
| --- | --- |
| 개발 | FN은 `npm start` |
| 운영 | `docker compose up --build -d` |

`.env`에는 시크릿을 넣지 않고 `.env.example`만 커밋한다.

<br>

| APP_MODE | 확인 방법 | API 주소 |
| --- | --- | --- |
| development | `npm start`, localhost:3000 | `http://localhost:8080` |
| production | `docker compose up --build -d` | `/bn`(nginx 프록시) |

<br>

- 예제 코드: [project-rules.mdc](../V02ShopRules/.cursor/rules/project-rules.mdc), [.env.example](../V02ShopRules/.env.example), [commit-rules.mdc](../V02ShopRules/.cursor/rules/commit-rules.mdc)

---

### 영역별 규칙

> 영역별 규칙은 `globs`에 맞는 파일에서만 붙는다.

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

> `.cursorignore`의 경로는 인덱싱과 컨텍스트에서 빠진다.

`node_modules`, 빌드 결과, 환경 파일, 로그를 제외한다. 문법은 `.gitignore`와 같다.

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
