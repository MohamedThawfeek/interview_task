import { useEffect, useState } from "react";
import ApiRequest from "../../service/axios";
import getApiError from "../../utils/get-api-error";

const useHome = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await ApiRequest.get("/dashboard/summary", {
          signal: controller.signal,
        });

        if (!response.success) {
          throw new Error(response.message || "Unable to load dashboard");
        }

        setDashboard(response.data);
      } catch (requestError) {
        if (requestError.code !== "ERR_CANCELED") {
          setError(getApiError(requestError, "Unable to load dashboard"));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadDashboard();
    return () => controller.abort();
  }, [requestVersion]);

  return {
    dashboard,
    loading,
    error,
    refresh: () => setRequestVersion((version) => version + 1),
  };
};

export default useHome;
