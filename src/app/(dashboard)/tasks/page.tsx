import { Circle, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { db } from "@/lib/db";

const priorityConfig: Record<string, { label: string; className: string }> = {
  URGENT: { label: "긴급", className: "bg-red-100 text-red-600" },
  HIGH: { label: "높음", className: "bg-orange-100 text-orange-600" },
  MEDIUM: { label: "보통", className: "bg-blue-100 text-blue-600" },
  LOW: { label: "낮음", className: "bg-gray-100 text-gray-500" },
};

const statusConfig: Record<string, { label: string; icon: React.ReactNode }> = {
  TODO: { label: "대기", icon: <Circle className="w-4 h-4 text-gray-400" /> },
  IN_PROGRESS: {
    label: "진행 중",
    icon: <Clock className="w-4 h-4 text-blue-500" />,
  },
  DONE: {
    label: "완료",
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
  },
  CANCELLED: {
    label: "취소",
    icon: <AlertCircle className="w-4 h-4 text-red-400" />,
  },
};

const statusGroups = ["TODO", "IN_PROGRESS", "DONE", "CANCELLED"] as const;
const statusLabels: Record<string, string> = {
  TODO: "대기",
  IN_PROGRESS: "진행 중",
  DONE: "완료",
  CANCELLED: "취소",
};

export default async function TasksPage() {
  const tasks = await db.task.findMany({
    include: { project: true },
    orderBy: [{ status: "asc" }, { order: "asc" }],
  });

  const grouped = statusGroups.map((status) => ({
    status,
    tasks: tasks.filter((t) => t.status === status),
  }));

  return (
    <main>
      <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-semibold text-gray-900">내 태스크</h1>
        <p className="text-xs text-gray-500 mt-0.5">전체 {tasks.length}개</p>
      </header>

      <div className="px-8 py-6 space-y-6">
        {grouped.map(({ status, tasks: groupTasks }) => (
          <div key={status}>
            <div className="flex items-center gap-2 mb-3">
              {statusConfig[status].icon}
              <span className="text-sm font-semibold text-gray-700">
                {statusLabels[status]}
              </span>
              <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
                {groupTasks.length}
              </span>
            </div>

            {groupTasks.length === 0 ? (
              <p className="text-sm text-gray-400 pl-6">태스크가 없습니다.</p>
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
                      <span className="shrink-0">
                        {statusConfig[task.status].icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${task.status === "DONE" ? "line-through text-gray-400" : "text-gray-800"}`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {task.project.name}
                        </p>
                      </div>
                      {task.dueDate && (
                        <span className="text-xs text-gray-400 shrink-0">
                          {new Date(task.dueDate).toLocaleDateString("ko-KR")}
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
        ))}
      </div>
    </main>
  );
}
