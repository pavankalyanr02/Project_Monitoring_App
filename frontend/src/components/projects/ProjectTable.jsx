import { Eye, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import { formatDate } from "../../utils/formatters";
import RiskBadge from "../risk/RiskBadge";

const ProjectTable = ({ projects = [] }) => {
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
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">
            Project Portfolio
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-800">
            All Projects
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Overview of projects currently being monitored.
          </p>
        </div>

        <div className="hidden rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-500 sm:block">
          {projects.length} Projects
        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[1000px] text-left">

          <thead className="border-b border-slate-100 bg-slate-50/70">

            <tr className="text-xs uppercase tracking-wider text-slate-400">

              <th className="px-6 py-4 font-semibold">
                Project
              </th>

              <th className="px-6 py-4 font-semibold">
                Location
              </th>

              <th className="px-6 py-4 font-semibold">
                Progress
              </th>

              <th className="px-6 py-4 font-semibold">
                Risk
              </th>

              <th className="px-6 py-4 font-semibold">
                Status
              </th>

              <th className="px-6 py-4 font-semibold">
                Start Date
              </th>

              <th className="px-6 py-4 text-right font-semibold">
                Action
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-slate-100">

            {projects.length > 0 ? (

              projects.map((project) => (

                <tr
                  key={project.id}
                  className="transition hover:bg-slate-50/80"
                >

                  {/* Project */}
                  <td className="px-6 py-5">

                    <div className="max-w-xs">

                      <p className="font-semibold text-slate-800">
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
                        className="text-violet-500"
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
                          className="h-full rounded-full bg-violet-600"
                          style={{
                            width: `${project.progress}%`,
                          }}
                        />

                      </div>

                      <span className="text-sm font-semibold text-slate-700">
                        {project.progress}%
                      </span>

                    </div>

                  </td>

                  {/* Risk */}
                  <td className="px-6 py-5">
                    <RiskBadge riskLevel={project.riskLevel} />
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
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-violet-600 transition hover:bg-violet-50"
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

                  <p className="font-medium text-slate-600">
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