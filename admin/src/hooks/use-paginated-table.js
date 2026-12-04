import { useEffect, useState } from "react";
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

        setRows(Array.isArray(response.data) ? response.data : []);
        setTotalPages(Math.max(Number(response.totalPages) || 1, 1));
        setTotalCount(Number(response.totalCount) || 0);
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
    retry: () => setRequestVersion((version) => version + 1),
  };
};

export default usePaginatedTable;
