# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
pnpm dev          # 개발 서버 실행 (http://localhost:3000)
pnpm build        # 프로덕션 빌드
pnpm lint         # ESLint 실행
pnpm test         # Vitest 테스트 실행
pnpm test -- --run src/path/to/test.ts  # 단일 테스트 파일 실행

pnpm db:push      # 스키마 변경을 DB에 즉시 반영 (개발용)
pnpm db:migrate   # 마이그레이션 파일 생성 후 적용 (프로덕션용)
pnpm db:studio    # Prisma Studio GUI 실행

pnpm dlx shadcn@latest add <component>  # shadcn/ui 컴포넌트 추가
pnpm prisma generate                    # Prisma 클라이언트 재생성 (스키마 수정 후)
```

## 아키텍처

### 라우트 구조

App Router 기반. 라우트 그룹으로 레이아웃을 분리한다:

- `src/app/(auth)/` — 로그인/회원가입 페이지 (사이드바 없는 레이아웃)
- `src/app/(dashboard)/` — 인증 후 진입하는 메인 화면
- `src/app/api/auth/[...nextauth]/` — NextAuth 핸들러 (건드리지 않음)
- `src/app/api/` — 그 외 API Routes는 여기에 추가

### 데이터 흐름

**서버 컴포넌트**에서 `db`를 직접 호출해 데이터를 가져오는 것이 기본 패턴이다. 클라이언트에서 변경이 필요할 때만 API Route + TanStack Query를 사용한다.

```
Server Component → db (Prisma) → 렌더링
Client Component → fetch /api/... → TanStack Query → 렌더링
```

### Prisma (DB)

- 클라이언트: `src/lib/db.ts`에서 `db`를 import해서 사용
- Prisma 7은 드라이버 어댑터가 필수. 현재 SQLite에 `@prisma/adapter-libsql` 사용
- 생성된 타입은 `src/generated/prisma/client`에 위치 (`@prisma/client`가 아님)
- 스키마 수정 후 반드시 `pnpm prisma generate` → `pnpm db:push` 순서로 실행
- `DATABASE_URL` 형식: `file:dev.db` (libsql 형식, `file:./dev.db` 아님)
- 운영 DB를 PostgreSQL(Supabase 등)로 전환 시: `prisma.config.ts`의 url과 `schema.prisma`의 provider만 변경, `db.ts`의 어댑터도 교체 필요

### 인증 (NextAuth v5)

- 설정: `src/lib/auth.ts`
- 서버 컴포넌트에서 세션: `const session = await auth()`
- 클라이언트에서 세션: `useSession()` (SessionProvider 래핑 필요 시 추가)
- 현재 GitHub / Google OAuth 등록. `.env`에 각 CLIENT_ID/SECRET 입력 필요
- 미들웨어로 라우트 보호 시 `src/middleware.ts` 생성 후 `auth`를 export

### 상태 관리

- **서버 상태**: TanStack Query (`src/components/providers.tsx`에서 QueryClient 제공, staleTime 60초)
- **클라이언트 전역 상태**: Zustand. 스토어는 `src/stores/`에 파일별로 분리
  - `app-store.ts` — 사이드바 열림/닫힘 등 UI 상태
  - 도메인별 상태는 별도 파일로 추가 (`project-store.ts` 등)

### 폼

React Hook Form + Zod 조합. 스키마는 컴포넌트 파일 상단에 `z.object()`로 정의하고 `useForm<z.infer<typeof schema>>`에 연결한다.

### UI 컴포넌트

- shadcn/ui 컴포넌트는 `pnpm dlx shadcn@latest add <name>`으로 추가하면 `src/components/ui/`에 복사됨
- 스타일 유틸리티: `cn()` — `src/lib/utils.ts`에 정의 (`clsx` + `tailwind-merge` 래핑)
- 아이콘: `lucide-react`

### 공통 타입

`src/types/index.ts`에 `Status`, `Priority`, `ApiResponse<T>`, `PaginatedResponse<T>` 정의.

## 주요 환경 변수 (.env)

| 변수                      | 설명                                            |
| ------------------------- | ----------------------------------------------- |
| `DATABASE_URL`            | `file:dev.db` (SQLite) 또는 libsql/postgres URL |
| `AUTH_SECRET`             | NextAuth 서명 키 (운영 환경에서 반드시 교체)    |
| `GITHUB_CLIENT_ID/SECRET` | GitHub OAuth                                    |
| `GOOGLE_CLIENT_ID/SECRET` | Google OAuth                                    |
