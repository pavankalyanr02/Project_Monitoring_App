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

/*
  Group projects by city.

  If multiple projects belong to the same city,
  they will be combined into one bar and the
  average progress will be displayed.
*/

const cityProgressMap = projects.reduce(
  (accumulator, project) => {

    const city =
      project.city?.trim() || "Unknown";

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

  },
  {}
);


const progressData = Object.entries(
  cityProgressMap
).map(([city, data]) => ({

  name: city,

  progress: Math.round(
    data.totalProgress /
    data.projectCount
  ),

  projectCount: data.projectCount,

}));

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
        new Date(b.startDate) -
        new Date(a.startDate)
    )
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-[1600px] space-y-8 pb-10">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        {/* Background Decoration */}

        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-100/60 blur-3xl" />

        <div className="absolute bottom-0 left-1/3 h-24 w-24 rounded-full bg-blue-100/60 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

          {/* Left */}

          <div>

            <div className="flex items-center gap-2">

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">

                <Activity size={18} />

              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">

                Project Intelligence

              </span>

            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">

              Project Dashboard

            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">

              Monitor project performance, progress, risks,
              and geographical activity from one intelligent
              project management workspace.

            </p>

          </div>


          {/* Right */}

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

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">

              Overview

            </p>

            <h2 className="mt-2 text-xl font-semibold text-slate-900">

              Project Portfolio

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              A real-time overview of your project ecosystem.

            </p>

          </div>


          <div className="flex items-center gap-2 text-sm text-slate-500">

            <TrendingUp
              size={16}
              className="text-violet-500"
            />

            Portfolio Progress

            <span className="font-semibold text-slate-800">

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
            color="violet"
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
          PORTFOLIO HEALTH
      ===================================================== */}

      <section className="grid gap-6 lg:grid-cols-3">


        {/* Portfolio Health */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">

                Portfolio Health

              </p>

              <h2 className="mt-2 text-lg font-semibold text-slate-900">

                Overall Performance

              </h2>

            </div>


            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">

              <TrendingUp size={20} />

            </div>

          </div>


          {/* Progress Circle Style */}

          <div className="mt-7">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-4xl font-bold text-slate-900">

                  {averageProgress}%

                </p>

                <p className="mt-1 text-sm text-slate-500">

                  Average project completion

                </p>

              </div>


              <div className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">

                Portfolio

              </div>

            </div>


            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">

              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-500 transition-all duration-700"
                style={{
                  width: `${averageProgress}%`,
                }}
              />

            </div>

          </div>


          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">

            <div>

              <p className="text-xs text-slate-500">

                Completed

              </p>

              <p className="mt-1 text-lg font-semibold text-emerald-600">

                {completedProjects}

              </p>

            </div>


            <div>

              <p className="text-xs text-slate-500">

                Active

              </p>

              <p className="mt-1 text-lg font-semibold text-blue-600">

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

                <h2 className="text-lg font-semibold text-slate-900">

                  Projects Requiring Attention

                </h2>

              </div>

              <p className="mt-1 text-sm text-slate-500">

                Projects with high risks or delayed progress.

              </p>

            </div>


            <Link
              to="/risk-analysis"
              className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
            >

              View Analysis

              <ArrowUpRight size={16} />

            </Link>

          </div>


          <div className="mt-5 divide-y divide-slate-100">

            {attentionProjects.length > 0 ? (

              attentionProjects.slice(0, 4).map(
                (project) => (

                  <Link
                    key={project.id}
                    to={`/projects/${project.id}`}
                    className="flex flex-col gap-4 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                  >

                    <div className="min-w-0">

                      <h3 className="truncate font-semibold text-slate-800">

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

                )
              )

            ) : (

              <div className="flex flex-col items-center justify-center py-10 text-center">

                <CheckCircle2
                  size={38}
                  className="text-emerald-400"
                />

                <p className="mt-3 font-semibold text-slate-700">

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

        <div className="mb-5 flex items-end justify-between">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">

              Analytics

            </p>

            <h2 className="mt-2 text-xl font-semibold text-slate-900">

              Performance Insights

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Compare progress and performance across your projects.

            </p>

          </div>


          <Link
            to="/analytics"
            className="hidden items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-800 sm:inline-flex"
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

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">

              Activity

            </p>

            <h2 className="mt-2 text-lg font-semibold text-slate-900">

              Recently Added Projects

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Latest projects in your monitoring workspace.

            </p>

          </div>


          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-800"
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
              className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
            >

              {/* Project */}

              <div className="flex min-w-0 items-center gap-4">

                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">

                  <FolderKanban size={20} />

                </div>


                <div className="min-w-0">

                  <h3 className="truncate font-semibold text-slate-800">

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

                    <span className="font-semibold text-slate-700">

                      {project.progress}%

                    </span>

                  </div>


                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                    <div
                      className="h-full rounded-full bg-violet-600"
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

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">

            Locations

          </p>

          <h2 className="mt-2 text-xl font-semibold text-slate-900">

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