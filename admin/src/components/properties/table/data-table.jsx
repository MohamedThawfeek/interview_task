import {
  FiChevronLeft,
  FiChevronRight,
  FiInbox,
  FiRefreshCw,
} from "react-icons/fi";
import Dropdown from "../dropdown";

const pageSizeOptions = [5, 10, 20, 50].map((size) => ({
  value: size,
  label: String(size),
}));

const DataTable = ({
  columns,
  rows,
  loading,
  error,
  onRetry,
  pagination,
  rowKey = "id",
  title = "Data table",
  minWidth = "760px",
}) => {
  const currentPage = pagination?.currentPage || 1;
  const totalPages = Math.max(pagination?.totalPages || 1, 1);
  const totalCount = pagination?.totalCount || 0;
  const pageSize = pagination?.pageSize || 10;
  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="min-h-0 flex-1 overflow-auto">
        <table
          aria-busy={loading}
          aria-label={title}
          className="w-full border-collapse text-left"
          style={{ minWidth }}
        >
          <thead className="sticky top-0 z-10 bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  className={`border-b border-slate-200 px-3 py-3 text-xs font-semibold text-slate-600 sm:px-5 sm:py-4 sm:text-sm ${
                    column.headerClassName || ""
                  }`}
                  key={column.key}
                  scope="col"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading &&
              Array.from({ length: 6 }).map((_, rowIndex) => (
                <tr key={`skeleton-${rowIndex}`}>
                  {columns.map((column, columnIndex) => (
                    <td className="px-3 py-3 sm:px-5 sm:py-4" key={column.key}>
                      <span
                        className={`block h-4 animate-pulse rounded bg-slate-200 ${
                          columnIndex === 0 ? "w-3/4" : "w-2/3"
                        }`}
                      />
                    </td>
                  ))}
                </tr>
              ))}

            {!loading && error && (
              <tr>
                <td className="px-6 py-16 text-center" colSpan={columns.length}>
                  <div className="mx-auto max-w-sm">
                    <p className="font-semibold text-slate-800">
                      Unable to load data
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {error}
                    </p>
                    <button
                      className="mx-auto mt-5 flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
                      onClick={onRetry}
                      type="button"
                    >
                      <FiRefreshCw className="size-4" aria-hidden="true" />
                      Try again
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {!loading && !error && rows.length === 0 && (
              <tr>
                <td className="px-6 py-16 text-center" colSpan={columns.length}>
                  <FiInbox
                    className="mx-auto size-9 text-slate-300"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-semibold text-slate-700">
                    No records found
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Records will appear here when they are available.
                  </p>
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              rows.map((row, rowIndex) => (
                <tr
                  className="transition hover:bg-slate-50/80"
                  key={
                    typeof rowKey === "function"
                      ? rowKey(row)
                      : row[rowKey] || rowIndex
                  }
                >
                  {columns.map((column) => (
                    <td
                      className={`px-3 py-3 text-sm text-slate-600 sm:px-5 sm:py-4 ${
                        column.cellClassName || ""
                      }`}
                      key={column.key}
                    >
                      {column.render
                        ? column.render(row, rowIndex)
                        : row[column.key] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {!loading && !error && rows.length > 0 && pagination && (
        <div className="flex flex-col gap-3 border-t border-slate-200 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-700">{startItem}</span>
            {" – "}
            <span className="font-semibold text-slate-700">{endItem}</span> of{" "}
            <span className="font-semibold text-slate-700">{totalCount}</span>
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            {pagination.onPageSizeChange && (
              <div className="flex w-full items-center justify-between gap-2 text-sm text-slate-500 sm:w-auto sm:justify-start">
                <span>Rows per page</span>
                <Dropdown
                  ariaLabel="Rows per page"
                  compact
                  onChange={pagination.onPageSizeChange}
                  options={pageSizeOptions}
                  placement="top"
                  value={pageSize}
                />
              </div>
            )}

            <nav
              aria-label={`${title} pagination`}
              className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start"
            >
              <button
                aria-label="Previous page"
                className="grid size-9 place-items-center rounded-lg border border-slate-300 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={currentPage <= 1}
                onClick={() => pagination.onPageChange(currentPage - 1)}
                type="button"
              >
                <FiChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <span className="min-w-24 text-center text-sm font-medium text-slate-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                aria-label="Next page"
                className="grid size-9 place-items-center rounded-lg border border-slate-300 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={currentPage >= totalPages}
                onClick={() => pagination.onPageChange(currentPage + 1)}
                type="button"
              >
                <FiChevronRight className="size-4" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
