# Cursor Basics

- [바이브 코딩이란](#바이브-코딩이란)
- [프로젝트 구성](#프로젝트-구성)
- [컨텍스트](#컨텍스트)
- [프로젝트 규칙 문서](#프로젝트-규칙-문서)
- [Git 협업 규칙](#git-협업-규칙)

<br>

---

### 바이브 코딩이란

> 바이브 코딩은 AI에게 의도를 말로 설명하고, 결과를 확인하며 고쳐 가는 개발 방식이다.

Cursor는 AI(Agent 모드)가 파일을 읽고 고치며 명령을 실행하는 편집기다. AI가 낸 결과는 직접 읽고 실행해 확인한다.

<br>

| 구분 | 직접 코딩 | 바이브 코딩 |
| --- | --- | --- |
| 입력 | 코드 | 지시문(프롬프트)과 참고 문서 |
| 결과 확인 | 직접 작성하므로 이해 | 읽고 실행해 검증 |
| 핵심 역량 | 문법과 구현 | 요구 정리, 범위 지정, 검토 |

---

### 프로젝트 구성

> 쇼핑몰 프로젝트를 세 단계로 발전시키는 방법이다.

Spring Boot, React, MySQL, Redis를 `docker compose`로 띄우고 로그인은 JWT와 Redis를 쓴다.

<br>

| 단계 | 폴더 | 내용 |
| --- | --- | --- |
| 1 | V01ShopInit | 기본 쇼핑몰, 프로젝트 규칙 문서, 디자인 가이드 |
| 2 | V02ShopRules | Cursor 규칙(`.cursor/rules`), 무시 파일, 디자인 문서와 목업 |
| 3 | V03ShopMcp | MCP 서버 설정, 공공 디자인 시스템 적용 |

<br>

- 예제 코드: [V01 compose 파일](../V01ShopInit/docker-compose.yml), [상품 컨트롤러](../V01ShopInit/BN/src/main/java/com/example/demo/Controller/ProductController.java), [상품 초기 데이터](../V01ShopInit/BN/src/main/java/com/example/demo/Config/ProductDataSeeder.java)
- 바이브 코딩으로 만든 쇼핑몰: [화면 코드](../V01ShopInit/FN/src), [서버 코드](../V01ShopInit/BN/src)

---

### 컨텍스트

> 컨텍스트는 AI가 답할 때 볼 수 있는 정보다.

`@파일`, `@폴더`로 필요한 문서만 붙이고 규칙은 짧게 쓴다.

<br>

| 방법 | 예 | 효과 |
| --- | --- | --- |
| 그냥 질문 | 라우터 코드 짜줘 | AI가 추측 |
| 문서 붙이기 | `@DesignGuide.md` 브랜드 색이 뭐야? | 문서를 근거로 답 |
| 규칙 파일 | `.cursor/rules/*.mdc` | 매번 자동으로 전달(다음 편) |

---

### 프로젝트 규칙 문서

> `PROJECT_RULE.md`는 사람과 AI가 먼저 읽는 규칙 문서다. 필수 문서 목록과 작업 시작 체크리스트를 적는다.

<br>

| 체크 항목 | 이유 |
| --- | --- |
| 브랜치 이름 규칙 준수 | 작업 종류를 이름으로 구분 |
| 한 커밋 한 목적 | 이력 추적과 되돌리기 쉬움 |
| main에 직접 커밋 금지 | 안정 버전 보호 |
| 디자인 토큰 사용, hex 하드코딩 금지 | 화면 일관성 |
| 범위 밖 수정 금지 | 동작하던 기능 보호 |
| 푸시 전 `docker compose up` 확인 | 전체 스택 정상 기동 검증 |

<br>

- 예제 코드: [PROJECT_RULE.md](../V01ShopInit/PROJECT_RULE.md)

---

### Git 협업 규칙

> 브랜치와 커밋 메시지 형식을 통일한다.

`main`, `dev`는 PR로만 병합한다. 작업 브랜치의 영역은 `fn`, `bn`, `db`, `redis`, `infra`이고 커밋 메시지는 `type: 한 줄 요약`이다.

<br>

| 브랜치 | 용도 |
| --- | --- |
| main | 배포 가능한 안정 버전 |
| dev | 팀 통합 개발 |
| feature/, fix/, refactor/ | 기능, 버그, 구조 개선 |
| docs/, chore/ | 문서, 설정과 빌드 |
| hotfix/ | 긴급 수정(main에서 분기) |

<br>

- 예제 코드: [GITBASE.md](../V01ShopInit/GITLOGS/GITBASE.md)
