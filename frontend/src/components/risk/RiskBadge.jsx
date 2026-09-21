import { getRiskColorClass } from "../../utils/riskHelpers";

const RiskBadge = ({ riskLevel }) => {
  const displayLabel = riskLevel
    ? riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1).toLowerCase()
    : "Unknown";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${getRiskColorClass(
        riskLevel
      )}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70"></span>
      {displayLabel}
    </span>
  );
};

export default RiskBadge;