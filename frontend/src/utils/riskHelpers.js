import { RISK_LEVELS } from "./constants";

export const getRiskColorClass = (riskLevel) => {
  const norm = (riskLevel || "").toUpperCase();
  switch (norm) {
    case "LOW":
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80";

    case "MEDIUM":
      return "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80";

    case "HIGH":
      return "bg-orange-50 text-orange-700 ring-1 ring-orange-200/80";

    case "CRITICAL":
      return "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80";

    default:
      return "bg-slate-100 text-slate-600 ring-1 ring-slate-200";
  }
};

export const calculateRiskScore = (probability, impact) => {
  if (
    probability === null ||
    probability === undefined ||
    impact === null ||
    impact === undefined
  ) {
    return 0;
  }

  return probability * impact;
};

export const getRiskLevelFromScore = (score) => {
  if (score >= 16) return RISK_LEVELS.CRITICAL;
  if (score >= 10) return RISK_LEVELS.HIGH;
  if (score >= 5) return RISK_LEVELS.MEDIUM;

  return RISK_LEVELS.LOW;
};