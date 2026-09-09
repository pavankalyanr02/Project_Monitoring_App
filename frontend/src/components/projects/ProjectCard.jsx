import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatters";
import RiskBadge from "../risk/RiskBadge";

const ProjectCard = ({ project }) => {
  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    Completed: "bg-blue-50 text-blue-700 ring-blue-100",
    Delayed: "bg-rose-50 text-rose-700 ring-rose-100",
    Pending: "bg-amber-50 text-amber-700 ring-amber-100",
  };

  const progressColor =
    project.status === "Completed"
      ? "bg-emerald-500"
      : project.status === "Delayed"
      ? "bg-rose-500"
      : "bg-violet-600";

  return (
    <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold text-slate-800">
            {project.name}
          </h3>

          <p className="mt-2 min-h-[40px] text-sm leading-5 text-slate-500">
            {project.description}
          </p>
        </div>

        <RiskBadge riskLevel={project.riskLevel} />

      </div>

      {/* Progress */}
      <div className="mt-6">

        <div className="mb-3 flex items-center justify-between">

          <span className="text-sm font-medium text-slate-500">
            Project Progress
          </span>

          <span className="text-sm font-semibold text-slate-800">
            {project.progress}%
          </span>

        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">

          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${project.progress}%` }}
          />

        </div>

      </div>

      {/* Information */}
      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">

        <div className="flex items-center gap-3 text-sm text-slate-500">

          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50">
            <MapPin size={16} className="text-violet-600" />
          </div>

          <span>
            {project.city}, {project.state}
          </span>

        </div>

        <div className="flex items-center gap-3 text-sm text-slate-500">

          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
            <CalendarDays size={16} className="text-slate-500" />
          </div>

          <span>
            Started {formatDate(project.startDate)}
          </span>

        </div>

      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${
            statusStyles[project.status] ||
            "bg-slate-100 text-slate-600 ring-slate-200"
          }`}
        >
          {project.status}
        </span>

        <Link
          to={`/projects/${project.id}`}
          className="flex items-center gap-2 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
        >
          View Details

          <ArrowUpRight
            size={17}
            className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

      </div>

    </div>
  );
};

export default ProjectCard;