import { RISK_LEVELS } from "./constants";

export const getRiskColorClass = (riskLevel) => {
  switch (riskLevel) {
    case RISK_LEVELS.LOW:
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";

    case RISK_LEVELS.MEDIUM:
      return "bg-amber-50 text-amber-700 ring-1 ring-amber-100";

    case RISK_LEVELS.HIGH:
      return "bg-orange-50 text-orange-700 ring-1 ring-orange-100";

    case RISK_LEVELS.CRITICAL:
      return "bg-rose-50 text-rose-700 ring-1 ring-rose-100";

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