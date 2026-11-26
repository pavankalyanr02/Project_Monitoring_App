
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { useProjects } from "../context/ProjectContext";

const Analytics = () => {
  const { projects } = useProjects();

  // Project progress grouped by state
  const stateProgressMap = projects.reduce(
    (accumulator, project) => {
      const state = project.state || "Unknown";

      if (!accumulator[state]) {
        accumulator[state] = {
          totalProgress: 0,
          projectCount: 0,
        };
      }

      accumulator[state].totalProgress += Number(
        project.progress || 0
      );

      accumulator[state].projectCount += 1;

      return accumulator;
    },
    {}
  );

  const progressData = Object.entries(stateProgressMap)
    .map(([state, data]) => ({
      name: state,
      progress: Math.round(
        data.totalProgress / data.projectCount
      ),
      projectCount: data.projectCount,
    }))
    .sort((a, b) => b.progress - a.progress);

  // Project status distribution
  const statusData = [
    {
      name: "Active",
      value: projects.filter(
        (project) => project.status === "Active"
      ).length,
    },
    {
      name: "Completed",
      value: projects.filter(
        (project) => project.status === "Completed"
      ).length,
    },
    {
      name: "Delayed",
      value: projects.filter(
        (project) => project.status === "Delayed"
      ).length,
    },
  ];

  const statusColors = {
    Active: "#2563eb",
    Completed: "#16a34a",
    Delayed: "#dc2626",
  };

  // Analytics statistics
  const totalProjects = projects.length;

  const averageProgress =
    projects.length > 0
      ? Math.round(
          projects.reduce(
            (total, project) =>
              total + Number(project.progress || 0),
            0
          ) / projects.length
        )
      : 0;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  // Custom progress tooltip
  const ProgressTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;

      return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
          <p className="font-semibold text-slate-900">
            {data.name}
          </p>

          <p className="mt-2 text-sm text-blue-600">
            Average Progress:{" "}
            <span className="font-semibold">
              {data.progress}%
            </span>
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Projects:{" "}
            <span className="font-semibold text-slate-700">
              {data.projectCount}
            </span>
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">

      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
          Performance Overview
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Analytics
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Analyze project performance and overall progress.
        </p>
      </div>

      {/* Analytics Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {/* Total Projects */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">
            Total Projects
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {totalProjects}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Projects currently being monitored
          </p>
        </div>

        {/* Average Progress */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5 transition hover:shadow-sm">
          <p className="text-sm font-medium text-blue-600">
            Average Progress
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-blue-700">
            {averageProgress}%
          </p>

          <p className="mt-2 text-xs text-blue-500">
            Overall project completion progress
          </p>
        </div>

        {/* Completed Projects */}
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 transition hover:shadow-sm">
          <p className="text-sm font-medium text-emerald-600">
            Completed Projects
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-emerald-700">
            {completedProjects}
          </p>

          <p className="mt-2 text-xs text-emerald-600">
            Successfully completed projects
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Project Progress by State */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900">
              Project Progress by State
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Average project progress across different states.
            </p>
          </div>

          {progressData.length > 0 ? (
            <div
              style={{
                height: Math.max(
                  300,
                  progressData.length * 42
                ),
                maxHeight: 650,
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={progressData}
                  layout="vertical"
                  margin={{
                    top: 5,
                    right: 25,
                    left: 15,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={115}
                    tick={{
                      fill: "#475569",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    content={<ProgressTooltip />}
                    cursor={{ fill: "#f1f5f9" }}
                  />

                  <Bar
                    dataKey="progress"
                    fill="#2563eb"
                    radius={[0, 6, 6, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[300px] flex-col items-center justify-center text-center">
              <p className="font-medium text-slate-600">
                No project data available
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Add projects to view state-wise progress.
              </p>
            </div>
          )}
        </section>

        {/* Project Status Distribution */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900">
              Project Status Distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Distribution of projects by current status.
            </p>
          </div>

          {totalProjects > 0 ? (
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="46%"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={3}
                    stroke="none"
                    label={({ value }) => value}
                  >
                    {statusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={statusColors[entry.name]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value, name) => [
                      value,
                      name,
                    ]}
                  />

                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={9}
                    wrapperStyle={{
                      fontSize: "12px",
                      paddingTop: "10px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[320px] flex-col items-center justify-center text-center">
              <p className="font-medium text-slate-600">
                No status data available
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Project status distribution will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Analytics;
