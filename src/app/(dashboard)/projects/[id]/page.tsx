import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Circle,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { db } from "@/lib/db";

const priorityConfig: Record<string, { label: string; className: string }> = {
  URGENT: { label: "긴급", className: "bg-red-100 text-red-600" },
  HIGH: { label: "높음", className: "bg-orange-100 text-orange-600" },
  MEDIUM: { label: "보통", className: "bg-blue-100 text-blue-600" },
  LOW: { label: "낮음", className: "bg-gray-100 text-gray-500" },
};

const statusGroups = [
  {
    key: "IN_PROGRESS",
    label: "진행 중",
    icon: <Clock className="w-4 h-4 text-blue-500" />,
  },
  {
    key: "TODO",
    label: "대기",
    icon: <Circle className="w-4 h-4 text-gray-400" />,
  },
  {
    key: "DONE",
    label: "완료",
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
  },
  {
    key: "CANCELLED",
    label: "취소",
    icon: <AlertCircle className="w-4 h-4 text-red-400" />,
  },
] as const;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await db.project.findUnique({
    where: { id },
    include: { tasks: { orderBy: { order: "asc" } }, owner: true },
  });

  if (!project) notFound();

  const total = project.tasks.length;
  const done = project.tasks.filter((t) => t.status === "DONE").length;
  const inProgress = project.tasks.filter(
    (t) => t.status === "IN_PROGRESS",
  ).length;
  const todo = project.tasks.filter((t) => t.status === "TODO").length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const allDone = total > 0 && done === total;
  const statusLabel = allDone ? "완료" : inProgress > 0 ? "진행 중" : "대기";
  const statusClass = allDone
    ? "bg-emerald-100 text-emerald-600"
    : inProgress > 0
      ? "bg-blue-100 text-blue-600"
      : "bg-gray-100 text-gray-500";

  return (
    <main>
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center gap-4 sticky top-0 z-10">
        <Link
          href="/projects"
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-2.5 flex-1">
          <span
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: project.color }}
          />
          <h1 className="text-lg font-semibold text-gray-900">
            {project.name}
          </h1>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClass}`}
          >
            {statusLabel}
          </span>
        </div>
      </header>

      <div className="px-8 py-6 space-y-6">
        {/* 설명 */}
        {project.description && (
          <p className="text-sm text-gray-500">{project.description}</p>
        )}

        {/* 진행률 카드 */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-900">진행률</span>
            <span className="text-sm font-bold text-gray-900">{pct}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, backgroundColor: project.color }}
            />
          </div>
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { label: "전체", value: total, color: "text-gray-700" },
              { label: "진행 중", value: inProgress, color: "text-blue-600" },
              { label: "대기", value: todo, color: "text-gray-500" },
              { label: "완료", value: done, color: "text-emerald-600" },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-gray-50 rounded-lg py-2">
                <p className={`text-lg font-bold ${color}`}>{value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 태스크 목록 */}
        <div className="space-y-4">
          {statusGroups.map(({ key, label, icon }) => {
            const groupTasks = project.tasks.filter((t) => t.status === key);
            return (
              <div key={key}>
                <div className="flex items-center gap-2 mb-2">
                  {icon}
                  <span className="text-sm font-semibold text-gray-700">
                    {label}
                  </span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
                    {groupTasks.length}
                  </span>
                </div>
                {groupTasks.length === 0 ? (
                  <p className="text-sm text-gray-400 pl-6">
                    태스크가 없습니다.
                  </p>
                ) : (
                  <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
                    {groupTasks.map((task) => {
                      const priority =
                        priorityConfig[task.priority] ?? priorityConfig.MEDIUM;
                      return (
                        <div
                          key={task.id}
                          className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors"
                        >
                          {icon}
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm font-medium ${key === "DONE" ? "line-through text-gray-400" : "text-gray-800"}`}
                            >
                              {task.title}
                            </p>
                            {task.description && (
                              <p className="text-xs text-gray-400 mt-0.5 truncate">
                                {task.description}
                              </p>
                            )}
                          </div>
                          {task.dueDate && (
                            <span className="text-xs text-gray-400 shrink-0">
                              {new Date(task.dueDate).toLocaleDateString(
                                "ko-KR",
                              )}
                            </span>
                          )}
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${priority.className}`}
                          >
                            {priority.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
