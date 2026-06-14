import {
  Circle,
  Clock,
  CheckCircle2,
  AlertCircle,
  type LucideIcon,
} from "lucide-react";
import type { Status, Priority } from "@/types";

// 상태별 표시 메타 정보 (라벨 / 아이콘 / 색상)
// 아이콘 "크기"는 사용처마다 다르므로(목록 w-4, 대시보드 w-3.5 등) 여기서 고정하지 않고
// 종류(icon)와 색상(iconColor)만 제공한다. 크기는 호출부에서 cn()으로 합쳐 지정한다.
export const STATUS_META: Record<
  Status,
  {
    label: string;
    icon: LucideIcon;
    iconColor: string; // 아이콘 텍스트 색상 클래스
    badgeClassName: string; // 배지 배경+글자 색상 클래스
  }
> = {
  TODO: {
    label: "대기",
    icon: Circle,
    iconColor: "text-gray-400",
    badgeClassName: "bg-gray-100 text-gray-500",
  },
  IN_PROGRESS: {
    label: "진행 중",
    icon: Clock,
    iconColor: "text-blue-500",
    badgeClassName: "bg-blue-100 text-blue-600",
  },
  DONE: {
    label: "완료",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
    badgeClassName: "bg-emerald-100 text-emerald-600",
  },
  CANCELLED: {
    label: "취소",
    icon: AlertCircle,
    iconColor: "text-red-400",
    badgeClassName: "bg-red-100 text-red-600",
  },
};

// 상태 표시 기본 순서 (태스크 목록의 그룹 컬럼 등)
export const STATUS_ORDER: Status[] = [
  "TODO",
  "IN_PROGRESS",
  "DONE",
  "CANCELLED",
];

// 우선순위별 표시 메타 정보 (라벨 / 배지 색상)
export const PRIORITY_META: Record<
  Priority,
  { label: string; badgeClassName: string }
> = {
  URGENT: { label: "긴급", badgeClassName: "bg-red-100 text-red-600" },
  HIGH: { label: "높음", badgeClassName: "bg-orange-100 text-orange-600" },
  MEDIUM: { label: "보통", badgeClassName: "bg-blue-100 text-blue-600" },
  LOW: { label: "낮음", badgeClassName: "bg-gray-100 text-gray-500" },
};
