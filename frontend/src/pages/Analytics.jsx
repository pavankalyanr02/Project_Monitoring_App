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

  // Progress data
  const progressData = projects.map((project) => ({
    name: project.state,
    progress: project.progress,
  }));

  // Status distribution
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
    (project) =>
      project.status === "Completed"
  ).length;

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Analytics
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Analyze project performance and overall progress.
        </p>
      </div>

      {/* Analytics Statistics */}
      <div className="grid gap-5 sm:grid-cols-3">

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Projects
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-800">
            {totalProjects}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Average Progress
          </p>

          <p className="mt-2 text-3xl font-bold text-blue-600">
            {averageProgress}%
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Completed Projects
          </p>

          <p className="mt-2 text-3xl font-bold text-green-600">
            {completedProjects}
          </p>
        </div>

      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Progress Chart */}
        <div className="h-[400px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <div className="mb-5">
            <h2 className="text-lg font-bold text-gray-800">
              Project Progress by State
            </h2>

            <p className="text-sm text-gray-500">
              Current project progress across different states.
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height="85%"
          >
            <BarChart data={progressData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis domain={[0, 100]} />

              <Tooltip />

              <Bar
                dataKey="progress"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>

        </div>

        {/* Status Chart */}
        <div className="h-[400px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <div className="mb-5">
            <h2 className="text-lg font-bold text-gray-800">
              Project Status Distribution
            </h2>

            <p className="text-sm text-gray-500">
              Distribution of projects by current status.
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height="85%"
          >
            <PieChart>

              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >

                {statusData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={statusColors[entry.name]}
                  />
                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
};

export default Analytics;