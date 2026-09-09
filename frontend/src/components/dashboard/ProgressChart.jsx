import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ProgressChart = ({ data = [] }) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">

      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Project Progress
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Progress comparison across all projects.
          </p>
        </div>

        <div className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
          
        </div>

      </div>

      {/* Chart */}
      <div className="h-[320px] px-4 py-5">

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 0,
            }}
          >

            <CartesianGrid
              vertical={false}
              stroke="#e2e8f0"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 12,
                fill: "#64748b",
              }}
            />

            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 12,
                fill: "#64748b",
              }}
            />

            <Tooltip
              cursor={{
                fill: "#f8fafc",
              }}
              contentStyle={{
                borderRadius: "6px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            />

            <Bar
              dataKey="progress"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
              maxBarSize={60}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default ProgressChart;