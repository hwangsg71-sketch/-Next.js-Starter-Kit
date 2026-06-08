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

const stats = [
  {
    label: "전체 프로젝트",
    value: "12",
    icon: LayoutDashboard,
    color: "bg-violet-100 text-violet-600",
  },
  {
    label: "진행 중 태스크",
    value: "34",
    icon: CheckSquare,
    color: "bg-blue-100 text-blue-600",
  },
  {
    label: "팀 멤버",
    value: "8",
    icon: Users,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    label: "이번 달 완료",
    value: "91%",
    icon: BarChart3,
    color: "bg-amber-100 text-amber-600",
  },
];

const projects = [
  {
    name: "웹사이트 리뉴얼",
    tasks: 12,
    done: 8,
    color: "bg-violet-500",
    status: "진행 중",
  },
  {
    name: "모바일 앱 개발",
    tasks: 20,
    done: 5,
    color: "bg-blue-500",
    status: "진행 중",
  },
  {
    name: "API 서버 구축",
    tasks: 9,
    done: 9,
    color: "bg-emerald-500",
    status: "완료",
  },
  {
    name: "디자인 시스템",
    tasks: 15,
    done: 3,
    color: "bg-amber-500",
    status: "지연",
  },
];

const tasks = [
  {
    title: "로그인 페이지 UI 구현",
    project: "웹사이트 리뉴얼",
    priority: "HIGH",
    status: "IN_PROGRESS",
  },
  {
    title: "Prisma 스키마 설계",
    project: "API 서버 구축",
    priority: "HIGH",
    status: "DONE",
  },
  {
    title: "칸반 보드 드래그앤드롭",
    project: "웹사이트 리뉴얼",
    priority: "MEDIUM",
    status: "TODO",
  },
  {
    title: "사용자 인증 플로우",
    project: "모바일 앱 개발",
    priority: "URGENT",
    status: "IN_PROGRESS",
  },
  {
    title: "다크모드 토글 구현",
    project: "디자인 시스템",
    priority: "LOW",
    status: "TODO",
  },
];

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

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 사이드바 */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col py-6 px-4 gap-1 shrink-0">
        <div className="flex items-center gap-2 px-2 mb-6">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900 text-sm">
            ProjectHub
          </span>
        </div>

        {[
          { icon: LayoutDashboard, label: "대시보드", active: true },
          { icon: CheckSquare, label: "내 태스크" },
          { icon: Users, label: "팀" },
          { icon: BarChart3, label: "리포트" },
        ].map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors w-full text-left ${
              active
                ? "bg-violet-50 text-violet-700"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}

        <div className="mt-6 mb-2 px-3">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            프로젝트
          </span>
        </div>
        {projects.map((p) => (
          <button
            key={p.name}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors w-full text-left"
          >
            <span className={`w-2 h-2 rounded-full shrink-0 ${p.color}`} />
            <span className="truncate">{p.name}</span>
          </button>
        ))}
      </aside>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 overflow-auto">
        {/* 헤더 */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">대시보드</h1>
            <p className="text-xs text-gray-500 mt-0.5">2026년 6월 8일</p>
          </div>
          <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />새 프로젝트
          </button>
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
            {/* 프로젝트 목록 */}
            <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-gray-900">
                  프로젝트
                </h2>
                <button className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1">
                  전체 보기 <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-3">
                {projects.map((p) => {
                  const pct = Math.round((p.done / p.tasks) * 100);
                  return (
                    <div key={p.name} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${p.color}`}
                          />
                          <span className="text-sm text-gray-800 font-medium">
                            {p.name}
                          </span>
                        </div>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            p.status === "완료"
                              ? "bg-emerald-100 text-emerald-600"
                              : p.status === "지연"
                                ? "bg-red-100 text-red-600"
                                : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          {p.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${p.color}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-400 w-8 text-right">
                          {pct}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">
                        {p.done}/{p.tasks} 태스크 완료
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 태스크 목록 */}
            <div className="col-span-3 bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-gray-900">
                  최근 태스크
                </h2>
                <button className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1">
                  전체 보기 <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-2">
                {tasks.map((task) => {
                  const priority = priorityConfig[task.priority];
                  const status = statusConfig[task.status];
                  return (
                    <div
                      key={task.title}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <span className="shrink-0">{status.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium truncate ${
                            task.status === "DONE"
                              ? "line-through text-gray-400"
                              : "text-gray-800"
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {task.project}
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
    </div>
  );
}
