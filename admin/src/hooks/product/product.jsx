import { useEffect } from "react";
import supabase from "../../config/supabase";
import usePaginatedTable from "../use-paginated-table";

const useOrders = () => {
  const table = usePaginatedTable("/product/products");
  const applyRealtimeChange = table.applyRealtimeChange;

  useEffect(() => {
    const channel = supabase
      .channel("ProductionOrder-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ProductionOrder",
        },
        applyRealtimeChange,
      )
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          console.error("ProductionOrder realtime connection failed");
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

export default useOrders;
