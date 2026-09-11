import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const RiskChart = ({ data = [] }) => {
  const COLORS = {
    Low: "#16a34a",
    Medium: "#eab308",
    High: "#f97316",
    Critical: "#dc2626",
  };

  return (
    <div className="h-[350px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-800">
          Risk Distribution
        </h2>

        <p className="text-sm text-gray-500">
          Overview of project risk levels
        </p>
      </div>

      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height="85%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[entry.name] || "#6b7280"}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-[250px] items-center justify-center">
          <p className="text-sm text-gray-500">
            No risk data available.
          </p>
        </div>
      )}
    </div>
  );
};

export default RiskChart;