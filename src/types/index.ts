// 공통 API 응답 타입
export type ApiResponse<T> = {
  data: T;
  error?: string;
};

// 페이지네이션 타입
export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

// 프로젝트 관련 공통 타입
export type Status = "TODO" | "IN_PROGRESS" | "DONE" | "CANCELLED";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
