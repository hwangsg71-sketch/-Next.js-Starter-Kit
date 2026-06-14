import { db } from "@/lib/db";
import { cn } from "@/lib/utils";
import { STATUS_META, STATUS_ORDER, PRIORITY_META } from "@/lib/constants";
import type { Priority } from "@/types";

export default async function TasksPage() {
  const tasks = await db.task.findMany({
    include: { project: true },
    orderBy: [{ status: "asc" }, { order: "asc" }],
  });

  const grouped = STATUS_ORDER.map((status) => ({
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
        {grouped.map(({ status, tasks: groupTasks }) => {
          const meta = STATUS_META[status];
          const StatusIcon = meta.icon;
          return (
            <div key={status}>
              <div className="flex items-center gap-2 mb-3">
                <StatusIcon className={cn("w-4 h-4", meta.iconColor)} />
                <span className="text-sm font-semibold text-gray-700">
                  {meta.label}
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
                      PRIORITY_META[task.priority as Priority] ??
                      PRIORITY_META.MEDIUM;
                    return (
                      <div
                        key={task.id}
                        className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors"
                      >
                        <span className="shrink-0">
                          <StatusIcon
                            className={cn("w-4 h-4", meta.iconColor)}
                          />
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
                          className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${priority.badgeClassName}`}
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
    </main>
  );
}
