import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import supabase from "../../config/supabase";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";
import usePaginatedTable from "../use-paginated-table";

const useOrders = () => {
  const table = usePaginatedTable("/product/products");
  const [deletingId, setDeletingId] = useState(null);
  const applyRealtimeChange = table.applyRealtimeChange;

  const deleteOrder = async (order) => {
    if (
      !window.confirm(
        `Delete order ${order.orderNumber}? This action cannot be undone.`,
      )
    ) {
      return;
    }

    try {
      setDeletingId(order.id);
      const response = await ApiRequest.delete(`/product/delete/${order.id}`);

      if (!response.success) {
        throw new Error(response.message || "Unable to delete order");
      }

      toast.success(response.message);
      table.applyRealtimeChange({
        eventType: "DELETE",
        old: { id: order.id },
      });
    } catch (error) {
      toast.error(getApiError(error, "Unable to delete order"));
    } finally {
      setDeletingId(null);
    }
  };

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
    deletingId,
    deleteOrder,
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
