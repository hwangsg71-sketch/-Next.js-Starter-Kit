import { db } from "@/lib/db";
import { CheckCircle2, Clock, Circle, AlertCircle } from "lucide-react";

export default async function ReportsPage() {
  const projects = await db.project.findMany({
    include: { tasks: true },
    orderBy: { createdAt: "desc" },
  });

  const allTasks = projects.flatMap((p) => p.tasks);
  const total = allTasks.length;
  const done = allTasks.filter((t) => t.status === "DONE").length;
  const inProgress = allTasks.filter((t) => t.status === "IN_PROGRESS").length;
  const todo = allTasks.filter((t) => t.status === "TODO").length;
  const cancelled = allTasks.filter((t) => t.status === "CANCELLED").length;
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;

  const summary = [
    {
      label: "완료",
      value: done,
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "진행 중",
      value: inProgress,
      icon: <Clock className="w-4 h-4 text-blue-500" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "대기",
      value: todo,
      icon: <Circle className="w-4 h-4 text-gray-400" />,
      color: "text-gray-600",
      bg: "bg-gray-50",
    },
    {
      label: "취소",
      value: cancelled,
      icon: <AlertCircle className="w-4 h-4 text-red-400" />,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <main>
      <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-semibold text-gray-900">리포트</h1>
        <p className="text-xs text-gray-500 mt-0.5">프로젝트 현황 요약</p>
      </header>

      <div className="px-8 py-6 space-y-6">
        {/* 전체 완료율 */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">
            전체 완료율
          </h2>
          <div className="flex items-end gap-4 mb-3">
            <span className="text-4xl font-bold text-gray-900">
              {completionRate}%
            </span>
            <span className="text-sm text-gray-500 mb-1">
              전체 {total}개 태스크
            </span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* 상태별 요약 */}
        <div className="grid grid-cols-4 gap-4">
          {summary.map(({ label, value, icon, color, bg }) => (
            <div
              key={label}
              className={`rounded-xl border border-gray-200 p-5 ${bg}`}
            >
              <div className="flex items-center gap-2 mb-2">
                {icon}
                <span className="text-sm text-gray-600">{label}</span>
              </div>
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-gray-400 mt-1">
                {total > 0 ? Math.round((value / total) * 100) : 0}%
              </p>
            </div>
          ))}
        </div>

        {/* 프로젝트별 현황 */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">
            프로젝트별 현황
          </h2>
          <div className="space-y-4">
            {projects.map((p) => {
              const pDone = p.tasks.filter((t) => t.status === "DONE").length;
              const pPct =
                p.tasks.length > 0
                  ? Math.round((pDone / p.tasks.length) * 100)
                  : 0;
              return (
                <div key={p.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: p.color }}
                      />
                      <span className="text-sm text-gray-800">{p.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {pDone}/{p.tasks.length} 완료 ({pPct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pPct}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
