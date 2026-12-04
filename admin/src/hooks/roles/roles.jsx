import usePaginatedTable from "../use-paginated-table";

const useRoles = () => {
  const table = usePaginatedTable("/role/roles");

  return {
    rows: table.rows,
    loading: table.loading,
    error: table.error,
    retry: table.retry,
    pagination: {
      currentPage: table.currentPage,
      totalPages: table.totalPages,
      totalCount: table.totalCount,
      pageSize: table.pageSize,
      onPageChange: table.setCurrentPage,
      onPageSizeChange: table.changePageSize,
    },
  };
};

export default useRoles;
