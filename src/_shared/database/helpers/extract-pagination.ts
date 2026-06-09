import { Pagination } from "../../shared/dto/pagination.dto";

export const extractPagination = (query: Pagination): Pagination => ({
    limit: query.limit,
    page: query.page,
    order: query.order,
    field: query.field,
}) 