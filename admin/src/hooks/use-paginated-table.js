import { useCallback, useEffect, useRef, useState } from "react";
import ApiRequest from "../service/axios";

const getErrorMessage = (error) => {
  const message = error.response?.data?.message;

  if (message && typeof message === "object") {
    return Object.values(message).join(", ");
  }

  return message || error.message || "Something went wrong";
};

const usePaginatedTable = (endpoint, initialPageSize = 10) => {
  const [rows, setRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestVersion, setRequestVersion] = useState(0);
  const processedDeleteIds = useRef(new Set());

  useEffect(() => {
    const controller = new AbortController();

    const loadRows = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await ApiRequest.get(endpoint, {
          params: { page: currentPage, limit: pageSize },
          signal: controller.signal,
        });

        if (!response.success) {
          throw new Error(response.message || "Unable to load data");
        }

        const nextTotalPages = Math.max(Number(response.totalPages) || 1, 1);

        setRows(Array.isArray(response.data) ? response.data : []);
        setTotalPages(nextTotalPages);
        setTotalCount(Number(response.totalCount) || 0);

        if (currentPage > nextTotalPages) {
          setCurrentPage(nextTotalPages);
        }
      } catch (requestError) {
        if (requestError.code !== "ERR_CANCELED") {
          setRows([]);
          setError(getErrorMessage(requestError));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadRows();

    return () => controller.abort();
  }, [currentPage, endpoint, pageSize, requestVersion]);

  const changePageSize = (newPageSize) => {
    setPageSize(Number(newPageSize));
    setCurrentPage(1);
  };

  const applyRealtimeChange = useCallback(
    (payload) => {
      const changedRow = payload.new;
      const deletedRow = payload.old;

      if (payload.eventType === "UPDATE") {
        setRows((currentRows) =>
          currentRows.map((row) => {
            if (row.id !== changedRow.id) return row;

            const nextRow = { ...row, ...changedRow };

            // Postgres change payloads do not include Prisma relations.
            if (
              row.assign_user &&
              row.assign_user.id === changedRow.assign_userId
            ) {
              nextRow.assign_user = row.assign_user;
            } else if (!("assign_user" in changedRow)) {
              nextRow.assign_user = null;
            }

            return nextRow;
          }),
        );
      }

      if (payload.eventType === "INSERT") {
        processedDeleteIds.current.delete(changedRow.id);

        setRows((currentRows) => {
          const rowAlreadyExists = currentRows.some(
            (row) => row.id === changedRow.id,
          );
          const hasSpace = currentRows.length < pageSize;

          if (rowAlreadyExists || currentPage !== totalPages || !hasSpace) {
            return currentRows;
          }

          return [...currentRows, changedRow];
        });

        setTotalCount((count) => {
          const nextCount = count + 1;
          setTotalPages(Math.max(Math.ceil(nextCount / pageSize), 1));
          return nextCount;
        });
      }

      if (payload.eventType === "DELETE") {
        if (!deletedRow?.id || processedDeleteIds.current.has(deletedRow.id)) {
          return;
        }

        processedDeleteIds.current.add(deletedRow.id);
        setRows((currentRows) =>
          currentRows.filter((row) => row.id !== deletedRow.id),
        );

        setTotalCount((count) => {
          const nextCount = Math.max(count - 1, 0);
          const nextTotalPages = Math.max(Math.ceil(nextCount / pageSize), 1);

          setTotalPages(nextTotalPages);
          setCurrentPage((page) => Math.min(page, nextTotalPages));

          return nextCount;
        });
      }
    },
    [currentPage, pageSize, totalPages],
  );

  return {
    rows,
    currentPage,
    totalPages,
    totalCount,
    pageSize,
    loading,
    error,
    setCurrentPage,
    changePageSize,
    applyRealtimeChange,
    retry: () => setRequestVersion((version) => version + 1),
  };
};

export default usePaginatedTable;
