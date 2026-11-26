
import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
  Loader2,
} from "lucide-react";

import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatters";
import RiskBadge from "../risk/RiskBadge";
import { useProjects } from "../../context/ProjectContext";

const ProjectCard = ({ project }) => {
  const { evaluateProjectRisk } = useProjects();
  const [evaluating, setEvaluating] = useState(false);

  const handleQuickEval = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!evaluateProjectRisk) return;

    try {
      setEvaluating(true);
      await evaluateProjectRisk(project.id);
    } catch (err) {
      alert(
        "Failed to evaluate risk: " +
        (err.response?.data?.detail || err.message)
      );
    } finally {
      setEvaluating(false);
    }
  };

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
      : "bg-blue-600";

  return (
    <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-bold text-[#172B4D]">
            {project.name}
          </h3>

          <p className="mt-2 min-h-[40px] text-sm leading-5 text-slate-500 line-clamp-2">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5">

          <RiskBadge
            riskLevel={project.risk_level || project.riskLevel}
          />

          <button
            type="button"
            onClick={handleQuickEval}
            disabled={evaluating}
            title="Evaluate risk with ML model"
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-100 hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {evaluating ? (
              <Loader2
                size={10}
                className="animate-spin"
              />
            ) : (
              <Sparkles size={10} />
            )}

            <span>
              {evaluating ? "Evaluating..." : "Evaluate ML"}
            </span>
          </button>

        </div>
      </div>

      {/* Progress */}
      <div className="mt-6">

        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">
            Project Progress
          </span>

          <span className="text-sm font-bold text-[#172B4D]">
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

        {/* Location */}
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
            <MapPin
              size={16}
              className="text-blue-700"
            />
          </div>

          <span>
            {project.city}, {project.state}
          </span>
        </div>

        {/* Start Date */}
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
            <CalendarDays
              size={16}
              className="text-slate-500"
            />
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
          className="flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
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
