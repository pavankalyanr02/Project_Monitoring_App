
import { useState } from "react";
import {
  Eye,
  MapPin,
  Sparkles,
  Loader2,
} from "lucide-react";

import { Link } from "react-router-dom";

import { formatDate } from "../../utils/formatters";
import RiskBadge from "../risk/RiskBadge";
import { useProjects } from "../../context/ProjectContext";

const ProjectTable = ({ projects = [] }) => {
  const { evaluateProjectRisk } = useProjects();
  const [evaluatingId, setEvaluatingId] = useState(null);

  const handleRowEval = async (id) => {
    if (!evaluateProjectRisk) return;

    try {
      setEvaluatingId(id);
      await evaluateProjectRisk(id);
    } catch (err) {
      alert(
        "Failed to evaluate risk: " +
        (err.response?.data?.detail || err.message)
      );
    } finally {
      setEvaluatingId(null);
    }
  };

  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700",
    Completed: "bg-blue-50 text-blue-700",
    Delayed: "bg-rose-50 text-rose-700",
    Pending: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Table Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Project Portfolio
          </p>

          <h2 className="mt-1 text-lg font-bold text-[#172B4D]">
            All Projects
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Overview of projects currently being monitored.
          </p>
        </div>

        <div className="hidden rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 sm:block">
          {projects.length} Projects
        </div>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[1000px] text-left">

          {/* Table Head */}
          <thead className="border-b border-slate-100 bg-slate-50">

            <tr className="text-xs uppercase tracking-wider text-slate-500">

              <th className="px-6 py-4 font-bold">
                Project
              </th>

              <th className="px-6 py-4 font-bold">
                Location
              </th>

              <th className="px-6 py-4 font-bold">
                Progress
              </th>

              <th className="px-6 py-4 font-bold">
                Risk
              </th>

              <th className="px-6 py-4 font-bold">
                Status
              </th>

              <th className="px-6 py-4 font-bold">
                Start Date
              </th>

              <th className="px-6 py-4 text-right font-bold">
                Action
              </th>

            </tr>

          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">

            {projects.length > 0 ? (

              projects.map((project) => (

                <tr
                  key={project.id}
                  className="transition hover:bg-blue-50/40"
                >

                  {/* Project */}
                  <td className="px-6 py-5">

                    <div className="max-w-xs">

                      <p className="font-bold text-[#172B4D]">
                        {project.name}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {project.description}
                      </p>

                    </div>

                  </td>

                  {/* Location */}
                  <td className="px-6 py-5">

                    <div className="flex items-center gap-2 text-sm text-slate-600">

                      <MapPin
                        size={16}
                        className="shrink-0 text-blue-600"
                      />

                      <span>
                        {project.city}, {project.state}
                      </span>

                    </div>

                  </td>

                  {/* Progress */}
                  <td className="px-6 py-5">

                    <div className="flex items-center gap-3">

                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">

                        <div
                          className="h-full rounded-full bg-blue-600 transition-all duration-500"
                          style={{
                            width: `${project.progress}%`,
                          }}
                        />

                      </div>

                      <span className="text-sm font-bold text-slate-700">
                        {project.progress}%
                      </span>

                    </div>

                  </td>

                  {/* Risk */}
                  <td className="px-6 py-5">

                    <div className="flex items-center gap-2">

                      <RiskBadge
                        riskLevel={project.risk_level || project.riskLevel}
                      />

                      <button
                        type="button"
                        onClick={() => handleRowEval(project.id)}
                        disabled={evaluatingId === project.id}
                        title="Evaluate risk with ML model"
                        className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {evaluatingId === project.id ? (
                          <Loader2
                            size={13}
                            className="animate-spin text-blue-600"
                          />
                        ) : (
                          <Sparkles size={13} />
                        )}
                      </button>

                    </div>

                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        statusStyles[project.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {project.status}
                    </span>

                  </td>

                  {/* Date */}
                  <td className="px-6 py-5 text-sm text-slate-500">
                    {formatDate(project.startDate)}
                  </td>

                  {/* Action */}
                  <td className="px-6 py-5 text-right">

                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 hover:text-blue-900"
                    >
                      <Eye size={16} />
                      View
                    </Link>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td
                  colSpan="7"
                  className="px-6 py-14 text-center"
                >
                  <p className="font-semibold text-[#172B4D]">
                    No projects available
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Projects will appear here once they are added.
                  </p>
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ProjectTable;
