export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
};

export function parsePagination(query: {
  page?: string | number;
  limit?: string | number;
}): { page: number; limit: number; skip: number } {
  const page = Math.max(1, Number(query.page ?? 1) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit ?? 10) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}


