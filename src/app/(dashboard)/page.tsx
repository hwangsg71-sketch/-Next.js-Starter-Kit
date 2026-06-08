import {
  LayoutDashboard,
  CheckSquare,
  Users,
  BarChart3,
  Plus,
  ArrowRight,
  Circle,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/db";

const priorityConfig: Record<string, { label: string; className: string }> = {
  URGENT: { label: "긴급", className: "bg-red-100 text-red-600" },
  HIGH: { label: "높음", className: "bg-orange-100 text-orange-600" },
  MEDIUM: { label: "보통", className: "bg-blue-100 text-blue-600" },
  LOW: { label: "낮음", className: "bg-gray-100 text-gray-500" },
};

const statusConfig: Record<string, { label: string; icon: React.ReactNode }> = {
  TODO: {
    label: "대기",
    icon: <Circle className="w-3.5 h-3.5 text-gray-400" />,
  },
  IN_PROGRESS: {
    label: "진행 중",
    icon: <Clock className="w-3.5 h-3.5 text-blue-500" />,
  },
  DONE: {
    label: "완료",
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />,
  },
  CANCELLED: {
    label: "취소",
    icon: <AlertCircle className="w-3.5 h-3.5 text-red-400" />,
  },
};

export default async function DashboardPage() {
  const [projects, tasks, userCount] = await Promise.all([
    db.project.findMany({
      include: { tasks: true },
      orderBy: { createdAt: "desc" },
    }),
    db.task.findMany({
      include: { project: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    db.user.count(),
  ]);

  const totalTasks = projects.reduce((sum, p) => sum + p.tasks.length, 0);
  const inProgressTasks = projects.reduce(
    (sum, p) => sum + p.tasks.filter((t) => t.status === "IN_PROGRESS").length,
    0,
  );
  const doneTasks = projects.reduce(
    (sum, p) => sum + p.tasks.filter((t) => t.status === "DONE").length,
    0,
  );
  const completionRate =
    totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const stats = [
    {
      label: "전체 프로젝트",
      value: String(projects.length),
      icon: LayoutDashboard,
      color: "bg-violet-100 text-violet-600",
    },
    {
      label: "진행 중 태스크",
      value: String(inProgressTasks),
      icon: CheckSquare,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "팀 멤버",
      value: String(userCount),
      icon: Users,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "전체 완료율",
      value: `${completionRate}%`,
      icon: BarChart3,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <main className="flex-1 overflow-auto">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">대시보드</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {new Date().toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <Link
          href="/projects/new"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />새 프로젝트
        </Link>
      </header>

      <div className="px-8 py-6 space-y-6">
        {/* 통계 카드 */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{label}</span>
                <span className={`p-2 rounded-lg ${color}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-4">
          {/* 프로젝트 진행률 */}
          <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-900">프로젝트</h2>
              <Link
                href="/projects"
                className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
              >
                전체 보기 <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {projects.map((p) => {
                const done = p.tasks.filter((t) => t.status === "DONE").length;
                const pct =
                  p.tasks.length > 0
                    ? Math.round((done / p.tasks.length) * 100)
                    : 0;
                const inProgress = p.tasks.some(
                  (t) => t.status === "IN_PROGRESS",
                );
                const allDone = p.tasks.length > 0 && done === p.tasks.length;
                const statusLabel = allDone
                  ? "완료"
                  : inProgress
                    ? "진행 중"
                    : "대기";
                const statusClass = allDone
                  ? "bg-emerald-100 text-emerald-600"
                  : inProgress
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-500";

                return (
                  <Link
                    key={p.id}
                    href={`/projects/${p.id}`}
                    className="block space-y-1.5 hover:opacity-80 transition-opacity"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: p.color }}
                        />
                        <span className="text-sm text-gray-800 font-medium">
                          {p.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClass}`}
                      >
                        {statusLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${pct}%`, backgroundColor: p.color }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 w-8 text-right">
                        {pct}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">
                      {done}/{p.tasks.length} 태스크 완료
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 최근 태스크 */}
          <div className="col-span-3 bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-900">
                최근 태스크
              </h2>
              <Link
                href="/tasks"
                className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
              >
                전체 보기 <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {tasks.map((task) => {
                const priority =
                  priorityConfig[task.priority] ?? priorityConfig.MEDIUM;
                const status = statusConfig[task.status] ?? statusConfig.TODO;
                return (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <span className="shrink-0">{status.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${task.status === "DONE" ? "line-through text-gray-400" : "text-gray-800"}`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {task.project.name}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${priority.className}`}
                    >
                      {priority.label}
                    </span>
                    <span className="text-xs text-gray-400 shrink-0">
                      {status.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
