import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import supabase from "../../config/supabase";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";
import usePaginatedTable from "../use-paginated-table";

const useRoles = () => {
  const table = usePaginatedTable("/role/roles");
  const [deletingId, setDeletingId] = useState(null);
  const applyRealtimeChange = table.applyRealtimeChange;

  const deleteRole = async (role) => {
    if (!window.confirm(`Delete the ${role.name} role? This action cannot be undone.`)) {
      return;
    }

    try {
      setDeletingId(role.id);
      const response = await ApiRequest.delete("/role/delete", {
        data: { id: role.id },
      });

      if (!response.success) {
        throw new Error(response.message || "Unable to delete role");
      }

      toast.success(response.message);
      table.applyRealtimeChange({
        eventType: "DELETE",
        old: { id: role.id },
      });
    } catch (error) {
      toast.error(getApiError(error, "Unable to delete role"));
    } finally {
      setDeletingId(null);
    }
  };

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
    deletingId,
    deleteRole,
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
