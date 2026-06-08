"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  BarChart3,
  FolderKanban,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "대시보드", href: "/" },
  { icon: CheckSquare, label: "내 태스크", href: "/tasks" },
  { icon: FolderKanban, label: "프로젝트", href: "/projects" },
  { icon: Users, label: "팀", href: "/team" },
  { icon: BarChart3, label: "리포트", href: "/reports" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 사이드바 */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col py-6 px-4 gap-1 shrink-0">
        <Link href="/" className="flex items-center gap-2 px-2 mb-6">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900 text-sm">
            ProjectHub
          </span>
        </Link>

        {navItems.map(({ icon: Icon, label, href }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-violet-50 text-violet-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          );
        })}
      </aside>

      {/* 콘텐츠 영역 */}
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
