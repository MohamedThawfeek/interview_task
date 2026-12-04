import { useEffect } from "react";
import supabase from "../../config/supabase";
import usePaginatedTable from "../use-paginated-table";

const useUsers = () => {
  const table = usePaginatedTable("/user/all-users");

  const applyRealtimeChange = table.applyRealtimeChange;

  useEffect(() => {
    const channel = supabase
      .channel("User-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "User",
        },
        applyRealtimeChange,
      )
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          console.error("User realtime connection failed");
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [applyRealtimeChange]);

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

export default useUsers;
