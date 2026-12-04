import { useEffect } from "react";
import supabase from "../../config/supabase";
import usePaginatedTable from "../use-paginated-table";

const useRoles = () => {
  const table = usePaginatedTable("/role/roles");
  const applyRealtimeChange = table.applyRealtimeChange;

  useEffect(() => {
    const channel = supabase
      .channel("Role-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "Role",
        },
        applyRealtimeChange,
      )
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          console.error("Role realtime connection failed");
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

export default useRoles;
