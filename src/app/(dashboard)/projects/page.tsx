import Link from "next/link";
import { Plus, CheckCircle2, Clock, Circle } from "lucide-react";
import { db } from "@/lib/db";

export default async function ProjectsPage() {
  const projects = await db.project.findMany({
    include: { tasks: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">프로젝트</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            전체 {projects.length}개
          </p>
        </div>
        <Link
          href="/projects/new"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />새 프로젝트
        </Link>
      </header>

      <div className="px-8 py-6 grid grid-cols-3 gap-4">
        {projects.map((p) => {
          const done = p.tasks.filter((t) => t.status === "DONE").length;
          const inProgress = p.tasks.filter(
            (t) => t.status === "IN_PROGRESS",
          ).length;
          const todo = p.tasks.filter((t) => t.status === "TODO").length;
          const pct =
            p.tasks.length > 0 ? Math.round((done / p.tasks.length) * 100) : 0;
          const allDone = p.tasks.length > 0 && done === p.tasks.length;
          const hasInProgress = inProgress > 0;
          const statusLabel = allDone
            ? "완료"
            : hasInProgress
              ? "진행 중"
              : "대기";
          const statusClass = allDone
            ? "bg-emerald-100 text-emerald-600"
            : hasInProgress
              ? "bg-blue-100 text-blue-600"
              : "bg-gray-100 text-gray-500";

          return (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  <h2 className="text-sm font-semibold text-gray-900">
                    {p.name}
                  </h2>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClass}`}
                >
                  {statusLabel}
                </span>
              </div>

              {p.description && (
                <p className="text-xs text-gray-500 mb-4 line-clamp-2">
                  {p.description}
                </p>
              )}

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>진행률</span>
                  <span className="font-medium">{pct}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: p.color }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />{" "}
                  {done}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-500" /> {inProgress}
                </span>
                <span className="flex items-center gap-1">
                  <Circle className="w-3.5 h-3.5 text-gray-400" /> {todo}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
