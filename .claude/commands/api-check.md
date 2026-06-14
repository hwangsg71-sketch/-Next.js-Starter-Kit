---
description: API Route들의 인증·검증·응답 컨벤션을 점검하고 개선점을 리포트
argument-hint: (선택) 특정 경로, 예: projects
allowed-tools: Read, Glob, Grep
---

# API Route 컨벤션·보안 점검

`src/app/api/**/route.ts`를 훑어 이 스타터 킷의 표준에서 벗어난 부분을 찾아 리포트한다.
인자(`$ARGUMENTS`)가 주어지면 해당 경로(`src/app/api/$ARGUMENTS/route.ts`)만 점검하고, 없으면 전체를 점검한다.

## 점검 전 기준 파악

표준을 먼저 확인한다:

- `src/lib/auth.ts` — `auth()`로 세션을 얻는 것이 정석 (NextAuth v5)
- `src/types/index.ts` — 응답은 `ApiResponse<T>` 형태
- CLAUDE.md의 "데이터 흐름" / "폼" 섹션 — 입력 검증 표준은 **Zod**

## 점검 항목

각 route 파일에 대해 다음을 확인하고, 문제마다 **파일:라인** 근거와 함께 보고한다:

1. **임시 인증 핵** — `db.user.findFirst()`처럼 인증을 우회해 사용자를 잡는 코드가 있는가?
   (`src/app/api/projects/route.ts`에 실제로 `// 인증 구현 전 임시` 핵이 있음)
   → `const session = await auth()` 기반 식별로 전환 제안

2. **입력 검증** — `req.json()` 결과를 수동(`name?.trim()` 등)으로 검사하는가?
   → Zod 스키마(`z.object()`)로 `safeParse` 검증하도록 제안

3. **응답 형태** — 성공/에러 응답이 `ApiResponse<T>`(`{ data }` / `{ error }`) 컨벤션을 따르는가?

4. **HTTP 메서드 커버리지** — 목록 페이지가 있는 리소스에 `GET` 핸들러가 빠져있지 않은가?

5. **에러 처리 일관성** — try/catch 유무, 상태코드(400/401/404/500) 적절성, 에러 메시지가 한국어인지

## 출력 형식

- 파일별로 묶어 발견 항목을 정리하되, **심각도(높음/중간/낮음)** 를 매긴다.
  - 높음: 인증 우회, 검증 누락
  - 중간: 응답 형태 불일치, 메서드 누락
  - 낮음: 메시지/스타일 불일치
- 각 항목에 수정 방향을 1~2줄로 제시한다. (이 커맨드는 **점검·리포트만** 하고 코드를 수정하지 않는다)
- 마지막에 "바로 고칠 우선순위 Top 3"를 요약한다.
