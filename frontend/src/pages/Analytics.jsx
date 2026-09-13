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

  // ==========================================
  // PROJECT PROGRESS BY STATE
  // Group multiple projects from the same state
  // and calculate their average progress
  // ==========================================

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

  const progressData = Object.entries(
    stateProgressMap
  ).map(([state, data]) => ({
    name: state,

    progress: Math.round(
      data.totalProgress / data.projectCount
    ),

    projectCount: data.projectCount,
  }));


  // ==========================================
  // STATUS DISTRIBUTION
  // ==========================================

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


  // ==========================================
  // STATUS COLORS
  // ==========================================

  const statusColors = {
    Active: "#2563eb",
    Completed: "#16a34a",
    Delayed: "#dc2626",
  };


  // ==========================================
  // ANALYTICS STATISTICS
  // ==========================================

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


  // ==========================================
  // CUSTOM TOOLTIP FOR PROGRESS CHART
  // ==========================================

  const ProgressTooltip = ({
    active,
    payload,
    label,
  }) => {

    if (
      active &&
      payload &&
      payload.length
    ) {

      const data = payload[0].payload;

      return (
        <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-md">

          <p className="font-semibold text-gray-800">
            {label}
          </p>

          <p className="mt-1 text-sm text-blue-600">
            Average Progress:{" "}

            <span className="font-semibold">
              {data.progress}%
            </span>

          </p>

          <p className="mt-1 text-sm text-gray-500">
            Projects:{" "}

            <span className="font-semibold text-gray-700">
              {data.projectCount}
            </span>

          </p>

        </div>
      );
    }

    return null;
  };


  return (

    <div className="mx-auto max-w-[1600px] space-y-6">


      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <div>

        <h1 className="text-2xl font-bold text-gray-800">

          Analytics

        </h1>


        <p className="mt-1 text-sm text-gray-500">

          Analyze project performance and overall progress.

        </p>

      </div>



      {/* ==========================================
          ANALYTICS STATISTICS
      ========================================== */}

      <div className="grid gap-5 sm:grid-cols-3">


        {/* Total Projects */}

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <p className="text-sm text-gray-500">

            Total Projects

          </p>


          <p className="mt-2 text-3xl font-bold text-gray-800">

            {totalProjects}

          </p>

        </div>



        {/* Average Progress */}

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <p className="text-sm text-gray-500">

            Average Progress

          </p>


          <p className="mt-2 text-3xl font-bold text-blue-600">

            {averageProgress}%

          </p>

        </div>



        {/* Completed Projects */}

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <p className="text-sm text-gray-500">

            Completed Projects

          </p>


          <p className="mt-2 text-3xl font-bold text-green-600">

            {completedProjects}

          </p>

        </div>


      </div>



      {/* ==========================================
          CHARTS
      ========================================== */}

      <div className="grid gap-6 lg:grid-cols-2">


        {/* ==========================================
            PROJECT PROGRESS BY STATE
        ========================================== */}

        <div className="h-[400px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm">


          {/* Chart Header */}

          <div className="mb-5">

            <h2 className="text-lg font-bold text-gray-800">

              Project Progress by State

            </h2>


            <p className="text-sm text-gray-500">

              Average project progress across different states.

            </p>

          </div>



          {/* Bar Chart */}

          <ResponsiveContainer
            width="100%"
            height="85%"
          >

            <BarChart
              data={progressData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 20,
              }}
            >


              {/* Grid */}

              <CartesianGrid
                strokeDasharray="3 3"
              />



              {/* X Axis */}

              <XAxis
                dataKey="name"
                interval={0}
                tickMargin={10}
              />



              {/* Y Axis */}

              <YAxis
                domain={[0, 100]}
              />



              {/* Tooltip */}

              <Tooltip
                content={<ProgressTooltip />}
              />



              {/* Bars */}

              <Bar
                dataKey="progress"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />


            </BarChart>

          </ResponsiveContainer>


        </div>



        {/* ==========================================
            PROJECT STATUS DISTRIBUTION
        ========================================== */}

        <div className="h-[400px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm">


          {/* Chart Header */}

          <div className="mb-5">

            <h2 className="text-lg font-bold text-gray-800">

              Project Status Distribution

            </h2>


            <p className="text-sm text-gray-500">

              Distribution of projects by current status.

            </p>

          </div>



          {/* Pie Chart */}

          <ResponsiveContainer
            width="100%"
            height="85%"
          >

            <PieChart>


              {/* Pie */}

              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >


                {/* Pie Colors */}

                {statusData.map(
                  (entry, index) => (

                    <Cell
                      key={`cell-${index}`}
                      fill={
                        statusColors[
                          entry.name
                        ]
                      }
                    />

                  )
                )}


              </Pie>



              {/* Tooltip */}

              <Tooltip />



              {/* Legend */}

              <Legend />


            </PieChart>

          </ResponsiveContainer>


        </div>


      </div>


    </div>

  );

};


export default Analytics;