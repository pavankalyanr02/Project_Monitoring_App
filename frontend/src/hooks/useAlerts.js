import { useEffect, useState } from "react";
import { getAlerts } from "../services/alertService";

const useAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true);

        const data = await getAlerts();

        setAlerts(data);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to fetch alerts");
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  return {
    alerts,
    loading,
    error,
  };
};

export default useAlerts;