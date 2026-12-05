import { useEffect, useState } from "react";
import supabase from "../../config/supabase";
import usePaginatedTable from "../use-paginated-table";
import toast from "react-hot-toast";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";

const useUsers = () => {
  const table = usePaginatedTable("/user/all-users");
  const [deletingId, setDeletingId] = useState(null);
  const applyRealtimeChange = table.applyRealtimeChange;

  const deleteUser = async (user) => {
    try {
      setDeletingId(user.id);
      const response = await ApiRequest.delete(`/user/delete/${user.id}`);

      if (!response.success) {
        throw new Error(response.message || "Unable to delete user");
      }

      toast.success(response.message);
      table.applyRealtimeChange({
        eventType: "DELETE",
        old: { id: user.id },
      });
    } catch (error) {
      toast.error(getApiError(error, "Unable to delete user"));
    } finally {
      setDeletingId(null);
    }
  };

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
    deletingId,
    deleteUser,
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
