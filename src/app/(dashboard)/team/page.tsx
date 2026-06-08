import { db } from "@/lib/db";
import { User } from "lucide-react";

export default async function TeamPage() {
  const users = await db.user.findMany({
    include: { tasks: true, projects: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <main>
      <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-semibold text-gray-900">팀</h1>
        <p className="text-xs text-gray-500 mt-0.5">멤버 {users.length}명</p>
      </header>

      <div className="px-8 py-6 grid grid-cols-3 gap-4">
        {users.map((user) => {
          const doneTasks = user.tasks.filter(
            (t) => t.status === "DONE",
          ).length;
          const inProgressTasks = user.tasks.filter(
            (t) => t.status === "IN_PROGRESS",
          ).length;
          return (
            <div
              key={user.id}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt={user.name ?? ""}
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-violet-600" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.name ?? "이름 없음"}
                  </p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </div>
              </div>
              <div className="flex gap-4 text-xs text-gray-500">
                <span>
                  프로젝트{" "}
                  <strong className="text-gray-800">
                    {user.projects.length}
                  </strong>
                </span>
                <span>
                  진행 중{" "}
                  <strong className="text-blue-600">{inProgressTasks}</strong>
                </span>
                <span>
                  완료 <strong className="text-emerald-600">{doneTasks}</strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
