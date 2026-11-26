
import {
  FolderKanban,
  CircleCheck,
  Clock3,
  TriangleAlert,
  TrendingUp,
  Activity,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

import StatCard from "../components/dashboard/StatCard";
import ProgressChart from "../components/dashboard/ProgressChart";
import IndiaMap from "../components/dashboard/IndiaMap";

import RiskBadge from "../components/risk/RiskBadge";

import { useProjects } from "../context/ProjectContext";
import { formatDate } from "../utils/formatters";

const Dashboard = () => {
  const { projects } = useProjects();

  /* ---------------- PROGRESS DATA ---------------- */

  // Group projects by city and calculate average progress.
  const cityProgressMap = projects.reduce((accumulator, project) => {
    const city = project.city?.trim() || "Unknown";

    if (!accumulator[city]) {
      accumulator[city] = {
        totalProgress: 0,
        projectCount: 0,
      };
    }

    accumulator[city].totalProgress += Number(
      project.progress || 0
    );

    accumulator[city].projectCount += 1;

    return accumulator;
  }, {});

  const progressData = Object.entries(cityProgressMap).map(
    ([city, data]) => ({
      name: city,
      progress: Math.round(
        data.totalProgress / data.projectCount
      ),
      projectCount: data.projectCount,
    })
  );

  /* ---------------- PROJECT STATISTICS ---------------- */

  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const activeProjects = projects.filter(
    (project) => project.status === "Active"
  ).length;

  const highRiskProjects = projects.filter(
    (project) =>
      project.riskLevel === "High" ||
      project.riskLevel === "Critical"
  ).length;

  /* ---------------- AVERAGE PROGRESS ---------------- */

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

  /* ---------------- PROJECTS NEEDING ATTENTION ---------------- */

  const attentionProjects = projects.filter(
    (project) =>
      project.riskLevel === "High" ||
      project.riskLevel === "Critical" ||
      project.status === "Delayed"
  );

  /* ---------------- RECENT PROJECTS ---------------- */

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.startDate) - new Date(a.startDate)
    )
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-[1600px] space-y-8 pb-10">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        {/* Background Decoration */}

        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-slate-100/80 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

          {/* Left Content */}

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Activity size={19} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Project Intelligence
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#172B4D]">
              Project Dashboard
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Monitor project performance, progress, risks,
              and geographical activity from one intelligent
              project management workspace.
            </p>
          </div>

          {/* Right Content */}

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>

                <span className="text-sm font-semibold text-emerald-700">
                  System Operational
                </span>
              </div>

              <p className="mt-1 text-xs text-emerald-600">
                All monitoring services are active
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* =====================================================
          PROJECT SUMMARY
      ===================================================== */}

      <section>

        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Overview
            </p>

            <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
              Project Portfolio
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              A real-time overview of your project ecosystem.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <TrendingUp
              size={16}
              className="text-blue-600"
            />

            Portfolio Progress

            <span className="font-bold text-[#172B4D]">
              {averageProgress}%
            </span>
          </div>

        </div>

        {/* STAT CARDS */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Projects"
            value={totalProjects}
            subtitle="Projects being monitored"
            icon={FolderKanban}
            color="blue"
          />

          <StatCard
            title="Completed"
            value={completedProjects}
            subtitle="Successfully completed"
            icon={CircleCheck}
            color="green"
          />

          <StatCard
            title="Active Projects"
            value={activeProjects}
            subtitle="Currently in progress"
            icon={Clock3}
            color="amber"
          />

          <StatCard
            title="High Risk"
            value={highRiskProjects}
            subtitle="Requires immediate attention"
            icon={TriangleAlert}
            color="rose"
          />

        </div>
      </section>

      {/* =====================================================
          PORTFOLIO HEALTH AND ATTENTION
      ===================================================== */}

      <section className="grid gap-6 lg:grid-cols-3">

        {/* Portfolio Health */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                Portfolio Health
              </p>

              <h2 className="mt-2 text-lg font-bold text-[#172B4D]">
                Overall Performance
              </h2>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <TrendingUp size={20} />
            </div>
          </div>

          {/* Progress */}

          <div className="mt-7">

            <div className="flex items-end justify-between">
              <div>
                <p className="text-4xl font-bold tracking-tight text-[#172B4D]">
                  {averageProgress}%
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Average project completion
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                Portfolio
              </div>
            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-800 to-blue-500 transition-all duration-700"
                style={{
                  width: `${averageProgress}%`,
                }}
              />
            </div>

          </div>

          {/* Portfolio Statistics */}

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">

            <div>
              <p className="text-xs font-medium text-slate-500">
                Completed
              </p>

              <p className="mt-1 text-lg font-bold text-emerald-600">
                {completedProjects}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">
                Active
              </p>

              <p className="mt-1 text-lg font-bold text-blue-700">
                {activeProjects}
              </p>
            </div>

          </div>
        </div>

        {/* Projects Needing Attention */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert
                  size={19}
                  className="text-rose-500"
                />

                <h2 className="text-lg font-bold text-[#172B4D]">
                  Projects Requiring Attention
                </h2>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Projects with high risks or delayed progress.
              </p>
            </div>

            <Link
              to="/risk-analysis"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
            >
              View Analysis
              <ArrowUpRight size={16} />
            </Link>

          </div>

          <div className="mt-5 divide-y divide-slate-100">

            {attentionProjects.length > 0 ? (
              attentionProjects.slice(0, 4).map((project) => (

                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="flex flex-col gap-4 rounded-lg px-2 py-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-[#172B4D]">
                      {project.name}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">

                      <span>
                        Progress:{" "}
                        <span className="font-semibold text-slate-700">
                          {project.progress}%
                        </span>
                      </span>

                      <span className="flex items-center gap-1">
                        <MapPin size={13} />
                        {project.city}
                      </span>

                      <span>
                        {project.status}
                      </span>

                    </div>
                  </div>

                  <RiskBadge
                    riskLevel={project.riskLevel}
                  />

                </Link>

              ))
            ) : (

              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2
                  size={38}
                  className="text-emerald-500"
                />

                <p className="mt-3 font-semibold text-[#172B4D]">
                  Everything looks good!
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  No projects currently require immediate attention.
                </p>
              </div>

            )}

          </div>
        </div>

      </section>

      {/* =====================================================
          PERFORMANCE INSIGHTS
      ===================================================== */}

      <section>

        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Analytics
            </p>

            <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
              Performance Insights
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Compare progress and performance across your projects.
            </p>
          </div>

          <Link
            to="/analytics"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-700 transition hover:text-blue-900 sm:inline-flex"
          >
            View Analytics
            <ArrowUpRight size={16} />
          </Link>

        </div>

        <ProgressChart data={progressData} />

      </section>

      {/* =====================================================
          RECENT PROJECTS
      ===================================================== */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Activity
            </p>

            <h2 className="mt-2 text-lg font-bold text-[#172B4D]">
              Recently Added Projects
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest projects in your monitoring workspace.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
          >
            View All Projects
            <ArrowUpRight size={16} />
          </Link>

        </div>

        {/* Projects */}

        <div className="divide-y divide-slate-100">

          {recentProjects.map((project) => (

            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="flex flex-col gap-4 p-5 transition-colors hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
            >

              {/* Project Details */}

              <div className="flex min-w-0 items-center gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <FolderKanban size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-[#172B4D]">
                    {project.name}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">

                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {project.city}, {project.state}
                    </span>

                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDate(project.startDate)}
                    </span>

                  </div>
                </div>

              </div>

              {/* Progress */}

              <div className="flex items-center gap-6">

                <div className="min-w-[140px]">

                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-500">
                      Progress
                    </span>

                    <span className="font-semibold text-[#172B4D]">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-500"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    />
                  </div>

                </div>

                <RiskBadge
                  riskLevel={project.riskLevel}
                />

              </div>

            </Link>

          ))}

        </div>
      </section>

      {/* =====================================================
          GEOGRAPHIC MONITORING
      ===================================================== */}

      <section>

        <div className="mb-5">

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Locations
          </p>

          <h2 className="mt-2 text-xl font-bold text-[#172B4D]">
            Geographic Monitoring
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View and monitor projects across different geographical
            locations in India.
          </p>

        </div>

        <IndiaMap projects={projects} />

      </section>

    </div>
  );
};

export default Dashboard;
