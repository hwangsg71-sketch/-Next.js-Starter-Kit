---
description: CRUD 리소스를 풀스택으로 스캐폴딩 (Prisma 모델 → 타입 → API Route → 서버 컴포넌트 페이지)
argument-hint: <리소스명 단수형, 예: milestone>
allowed-tools: Read, Edit, Write, Bash(pnpm prisma generate), Bash(pnpm db:push), Glob, Grep
---

# 새 CRUD 리소스 스캐폴딩

`$ARGUMENTS` 리소스를 이 스타터 킷의 기존 컨벤션에 맞춰 풀스택으로 생성한다.
인자는 **단수형 영어 모델명**으로 받는다 (예: `milestone`, `comment`).

## 작업 전 확인

먼저 기존 패턴을 참고용으로 읽어 컨벤션을 그대로 따른다:

- `prisma/schema.prisma` — 모델 정의 스타일 (cuid id, createdAt/updatedAt, 관계, onDelete)
- `src/types/index.ts` — 공통 타입 정의 위치
- `src/app/api/projects/route.ts` — API Route 구조
- `src/app/(dashboard)/projects/page.tsx` — 서버 컴포넌트에서 `db` 직접 호출하는 패턴, violet 테마, lucide 아이콘, 한국어 카피

## 생성 단계 (반드시 이 순서대로)

1. **Prisma 모델** — `prisma/schema.prisma`에 `$ARGUMENTS` 모델(첫 글자 대문자)을 추가한다.
   - `id String @id @default(cuid())`, `createdAt`, `updatedAt` 기본 포함
   - 도메인에 맞는 관계가 필요하면 기존 `Project`/`Task` 관계 스타일(`onDelete: Cascade`)을 따른다
   - 필요한 필드는 사용자에게 간단히 확인하되, 불명확하면 `name String`, `description String?` 정도의 합리적 기본값으로 진행하고 결정 사항을 보고한다

2. **클라이언트 재생성 + DB 반영** — CLAUDE.md에 명시된 순서를 **반드시 지킨다**:

   ```bash
   pnpm prisma generate
   pnpm db:push
   ```

   생성 타입은 `@prisma/client`가 아니라 `src/generated/prisma/client`에 위치함을 유의한다.

3. **공통 타입** — `src/types/index.ts`에 필요한 타입을 추가한다 (응답은 `ApiResponse<T>` 활용).

4. **API Route** — `src/app/api/<리소스 복수형>/route.ts`를 생성한다.
   - `GET`(목록)과 `POST`(생성) 핸들러 모두 작성
   - 입력 검증은 **Zod 스키마**로 한다 (CLAUDE.md 표준: React Hook Form + Zod)
   - `src/lib/db`의 `db`, `src/lib/auth`의 `auth()`를 사용한다.
     `db.user.findFirst()` 같은 임시 인증 핵은 쓰지 말고 `const session = await auth()`로 사용자 식별
   - try/catch + 적절한 상태코드(201/400/401/500), 한국어 에러 메시지

5. **목록 페이지** — `src/app/(dashboard)/<리소스 복수형>/page.tsx`를 서버 컴포넌트로 생성한다.
   - 클라이언트 fetch 없이 `db.<resource>.findMany()`를 직접 호출 (스타터의 기본 데이터 흐름)
   - 들여쓰기 2칸, Tailwind, violet(`violet-600`) 강조, `lucide-react` 아이콘, 한국어 UI 카피
   - `cn()` 유틸(`src/lib/utils.ts`)을 적절히 활용

## 마무리

- 생성/수정한 파일 목록과 각 파일의 역할을 한국어로 요약한다.
- 사용자가 추가로 손봐야 할 부분(예: 관계 필드 확정, 페이지 라우팅 연결)을 짚어준다.
