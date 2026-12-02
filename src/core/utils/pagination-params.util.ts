import { Pagination } from "../models/Pagination";

const sortColumns: Record<string, string> = {
  createdAt: "created_at",
  updatedAt: "updated_at",
  createdBy: "created_by",
  updatedBy: "updated_by",
};

export function buildPaginationParams(
  pagination: Pagination,
  filterField: string,
  filterValue: string,
) {
  return {
    page: pagination.page,
    linesPerPage: pagination.linesPerPage,
    direction: pagination.direction,
    orderBy: sortColumns[pagination.orderBy] || pagination.orderBy,
    [filterField]: filterValue.trim(),
  };
}
