---
description: Prisma 스키마를 안전한 순서로 동기화 (generate → db:push) + 환경 검증
argument-hint: (선택) seed — 동기화 후 시드 실행
allowed-tools: Read, Bash(pnpm prisma generate), Bash(pnpm db:push), Bash(pnpm db:seed), Grep
---

# Prisma 안전 동기화

스키마 변경을 DB에 반영한다. CLAUDE.md에 명시된 **정해진 순서와 형식**을 지켜 실수를 막는다.

## 1. 사전 검증

동기화 전에 흔한 함정을 먼저 확인한다:

- **`DATABASE_URL` 형식** — `.env`를 읽어 값이 libsql 형식(`file:dev.db`)인지 확인한다.
  `file:./dev.db`처럼 `./`가 붙어 있으면 Prisma 7 + libsql 어댑터에서 깨지므로 경고하고 중단한다.
- `prisma/schema.prisma`의 generator `output`이 `../src/generated/prisma`를 가리키는지 확인.

## 2. 동기화 (반드시 이 순서)

CLAUDE.md 규칙: "스키마 수정 후 **반드시** `pnpm prisma generate` → `pnpm db:push` 순서로 실행".

```bash
pnpm prisma generate
pnpm db:push
```

- `generate`가 실패하면 push로 넘어가지 말고 멈춰서 원인을 보고한다.
- 생성 타입은 `@prisma/client`가 아니라 `src/generated/prisma/client`에 위치함을 유의한다.

## 3. (선택) 시드

인자(`$ARGUMENTS`)에 `seed`가 포함되면 동기화 성공 후 `pnpm db:seed`를 실행한다.

## 마무리

- 각 단계의 성공/실패를 한국어로 명확히 보고한다.
- 실패 시 정확한 에러 메시지와 함께 다음 조치(예: `DATABASE_URL` 수정, 스키마 문법 오류 위치)를 제시한다.
- 운영 DB(PostgreSQL) 전환이 감지되면(provider가 sqlite가 아니면) `db:push` 대신 `pnpm db:migrate` 사용을 권고한다.
