import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { name, description, color } = await req.json();

    if (!name?.trim()) {
      return NextResponse.json(
        { error: "프로젝트 이름은 필수입니다." },
        { status: 400 },
      );
    }

    // 첫 번째 유저를 owner로 사용 (인증 구현 전 임시)
    const owner = await db.user.findFirst();
    if (!owner) {
      return NextResponse.json(
        { error: "사용자가 없습니다. 시드를 먼저 실행해주세요." },
        { status: 400 },
      );
    }

    const project = await db.project.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
        color: color ?? "#8b5cf6",
        ownerId: owner.id,
      },
    });

    return NextResponse.json({ data: project }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "프로젝트 생성에 실패했습니다." },
      { status: 500 },
    );
  }
}
