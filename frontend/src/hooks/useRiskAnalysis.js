import { useEffect, useState } from "react";
import { getRiskAnalysis } from "../services/riskService";

const useRiskAnalysis = () => {
  const [riskData, setRiskData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRiskAnalysis = async () => {
      try {
        setLoading(true);

        const data = await getRiskAnalysis();

        setRiskData(data);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to fetch risk analysis");
      } finally {
        setLoading(false);
      }
    };

    fetchRiskAnalysis();
  }, []);

  return {
    riskData,
    loading,
    error,
  };
};

export default useRiskAnalysis;