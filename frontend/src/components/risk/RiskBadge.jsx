import { getRiskColorClass } from "../../utils/riskHelpers";

const RiskBadge = ({ riskLevel }) => {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getRiskColorClass(
        riskLevel
      )}`}
    >
      {riskLevel || "Unknown"}
    </span>
  );
};

export default RiskBadge;