import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: "file:dev.db" });
const db = new PrismaClient({ adapter });

async function main() {
  // 기존 데이터 초기화
  await db.task.deleteMany();
  await db.project.deleteMany();
  await db.user.deleteMany();

  // 사용자 생성
  const user = await db.user.create({
    data: {
      email: "admin@example.com",
      name: "관리자",
    },
  });

  // 프로젝트 생성
  const [p1, p2, p3, p4] = await Promise.all([
    db.project.create({
      data: { name: "웹사이트 리뉴얼", color: "#8b5cf6", ownerId: user.id },
    }),
    db.project.create({
      data: { name: "모바일 앱 개발", color: "#3b82f6", ownerId: user.id },
    }),
    db.project.create({
      data: { name: "API 서버 구축", color: "#10b981", ownerId: user.id },
    }),
    db.project.create({
      data: { name: "디자인 시스템", color: "#f59e0b", ownerId: user.id },
    }),
  ]);

  // 태스크 생성
  await db.task.createMany({
    data: [
      {
        title: "로그인 페이지 UI 구현",
        projectId: p1.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "IN_PROGRESS",
        order: 1,
      },
      {
        title: "메인 레이아웃 컴포넌트",
        projectId: p1.id,
        assigneeId: user.id,
        priority: "MEDIUM",
        status: "DONE",
        order: 2,
      },
      {
        title: "반응형 네비게이션 바",
        projectId: p1.id,
        assigneeId: user.id,
        priority: "MEDIUM",
        status: "DONE",
        order: 3,
      },
      {
        title: "다크모드 토글 구현",
        projectId: p1.id,
        assigneeId: user.id,
        priority: "LOW",
        status: "TODO",
        order: 4,
      },
      {
        title: "SEO 메타태그 설정",
        projectId: p1.id,
        assigneeId: user.id,
        priority: "LOW",
        status: "TODO",
        order: 5,
      },

      {
        title: "사용자 인증 플로우",
        projectId: p2.id,
        assigneeId: user.id,
        priority: "URGENT",
        status: "IN_PROGRESS",
        order: 1,
      },
      {
        title: "푸시 알림 연동",
        projectId: p2.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "TODO",
        order: 2,
      },
      {
        title: "오프라인 모드 지원",
        projectId: p2.id,
        assigneeId: user.id,
        priority: "MEDIUM",
        status: "TODO",
        order: 3,
      },

      {
        title: "Prisma 스키마 설계",
        projectId: p3.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "DONE",
        order: 1,
      },
      {
        title: "REST API 엔드포인트",
        projectId: p3.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "DONE",
        order: 2,
      },
      {
        title: "JWT 인증 미들웨어",
        projectId: p3.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "DONE",
        order: 3,
      },
      {
        title: "API 문서화 (Swagger)",
        projectId: p3.id,
        assigneeId: user.id,
        priority: "MEDIUM",
        status: "DONE",
        order: 4,
      },

      {
        title: "컬러 토큰 정의",
        projectId: p4.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "DONE",
        order: 1,
      },
      {
        title: "버튼 컴포넌트",
        projectId: p4.id,
        assigneeId: user.id,
        priority: "HIGH",
        status: "IN_PROGRESS",
        order: 2,
      },
      {
        title: "폼 컴포넌트 세트",
        projectId: p4.id,
        assigneeId: user.id,
        priority: "MEDIUM",
        status: "TODO",
        order: 3,
      },
    ],
  });

  console.log("✅ 시드 완료");
  console.log(`   사용자: 1명`);
  console.log(`   프로젝트: 4개`);
  console.log(`   태스크: 15개`);
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
