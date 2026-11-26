
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  TrendingUp,
  Building2,
  AlertTriangle,
  IndianRupee,
  Activity,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import RiskBadge from "../components/risk/RiskBadge";
import { formatDate } from "../utils/formatters";
import { useProjects } from "../context/ProjectContext";
import useAuth from "../hooks/useAuth";

import {
  getProjectById,
  evaluateProjectRisk as apiEvaluateProjectRisk,
} from "../services/projectService";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const {
    projects,
    loading,
    deleteProject,
    updateProject,
    evaluateProjectRisk,
  } = useProjects();

  const { hasPermission } = useAuth();

  const [evaluating, setEvaluating] = useState(false);
  const [evalSuccess, setEvalSuccess] = useState(null);
  const [currentProject, setCurrentProject] = useState(null);
  const [isFetchingSingle, setIsFetchingSingle] = useState(false);

  // Fetch project details
  useEffect(() => {
    const found = projects.find(
      (p) => p.id === Number(projectId)
    );

    if (found) {
      setCurrentProject(found);
    } else if (!loading) {
      setIsFetchingSingle(true);

      getProjectById(projectId)
        .then((data) => {
          if (data) {
            setCurrentProject(data);
          }
        })
        .catch((err) => {
          console.warn("Failed to fetch project by id:", err);
        })
        .finally(() => {
          setIsFetchingSingle(false);
        });
    }
  }, [projects, projectId, loading]);

  const project =
    currentProject ||
    projects.find((p) => p.id === Number(projectId));

  // Delete project
  const handleDelete = async () => {
    if (!hasPermission("delete_projects")) {
      alert("You do not have permission to delete projects.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${
        project?.name || "this project"
      }"?`
    );

    if (!confirmDelete || !project) return;

    try {
      await deleteProject(project.id);
      navigate("/projects");
    } catch (err) {
      alert("Failed to delete project: " + err.message);
    }
  };

  // ML Risk Evaluation
  const handleEvaluateRisk = async () => {
    if (!project) return;

    try {
      setEvaluating(true);

      let res;

      if (evaluateProjectRisk) {
        res = await evaluateProjectRisk(project.id);
      } else {
        res = await apiEvaluateProjectRisk(project.id);
      }

      if (res) {
        setEvalSuccess(res);

        const newRisk =
          res.risk_level || res.riskLevel || "Medium";

        setCurrentProject((prev) =>
          prev
            ? {
                ...prev,
                risk_level: newRisk,
                riskLevel: newRisk,
              }
            : prev
        );

        if (updateProject) {
          updateProject(project.id, {
            risk_level: newRisk,
            riskLevel: newRisk,
          });
        }
      }
    } catch (err) {
      alert(
        "Risk evaluation failed: " +
          (err.response?.data?.detail || err.message)
      );
    } finally {
      setEvaluating(false);
    }
  };

  // Loading state
  if (loading || isFetchingSingle) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <Loader2 className="h-9 w-9 animate-spin text-blue-600" />

        <p className="mt-4 text-sm font-semibold text-slate-700">
          Loading Infrastructure Asset Details...
        </p>
      </div>
    );
  }

  // Project not found
  if (!project) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
          <Building2 size={26} className="text-slate-500" />
        </div>

        <h2 className="mt-4 text-xl font-bold text-[#172B4D]">
          Project Not Found
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          The infrastructure project with ID #{projectId} does not exist or has been removed.
        </p>

        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </div>
    );
  }

  // Financial calculations
  const originalCost = Number(
    project.original_cost || project.originalCost || 0
  );

  const revisedCost = Number(
    project.revised_cost ||
      project.revisedCost ||
      originalCost
  );

  const expenditure = Number(
    project.cumulative_expenditure ||
      project.cumulativeExpenditure ||
      0
  );

  const costVariance =
    revisedCost > originalCost && originalCost > 0
      ? Math.round(
          ((revisedCost - originalCost) / originalCost) * 100
        )
      : 0;

  const budgetUtilization =
    originalCost > 0
      ? Math.min(
          100,
          Math.round((expenditure / originalCost) * 100)
        )
      : 0;

  const physicalProgress = Math.min(
    100,
    Math.max(0, Number(project.progress || 0))
  );

  const costRisk = Math.min(
    100,
    Math.round((evalSuccess?.cost_risk || 0) * 100)
  );

  const timeRisk = Math.min(
    100,
    Math.round((evalSuccess?.time_risk || 0) * 100)
  );

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">

      {/* ================= BACK NAVIGATION ================= */}

      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
      >
        <ArrowLeft size={16} />
        Back to Projects Directory
      </Link>

      {/* ================= PROJECT HEADER ================= */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">

          {/* Project Information */}
          <div className="min-w-0 space-y-3">

            <div className="flex flex-wrap items-center gap-3">

              <h1 className="text-2xl font-bold tracking-tight text-[#172B4D] md:text-3xl">
                {project.name}
              </h1>

              <RiskBadge
                riskLevel={
                  project.risk_level ||
                  project.riskLevel ||
                  "Low"
                }
              />

            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              {project.description ||
                "Monitored infrastructure asset under central/state capital oversight."}
            </p>

            {/* Project Metadata */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">

              {project.agency && (
                <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700">
                  <Building2
                    size={14}
                    className="text-slate-500"
                  />
                  {project.agency}
                </span>
              )}

              {project.project_id && (
                <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 font-mono text-blue-800">
                  Ref ID: #{project.project_id}
                </span>
              )}

              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">
                {project.city}, {project.state}
              </span>

            </div>
          </div>

          {/* Status and Actions */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">

            <span
              className={`rounded-xl border px-4 py-2 text-xs font-bold uppercase tracking-wide ${
                project.status === "Active"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : project.status === "Completed"
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : project.status === "Delayed"
                  ? "border-rose-200 bg-rose-50 text-rose-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {project.status || "Active"}
            </span>

            {hasPermission("edit_projects") && (
              <Link
                to={`/projects/${project.id}/edit`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Pencil size={15} />
                Edit Project
              </Link>
            )}

            {hasPermission("delete_projects") && (
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
              >
                <Trash2 size={15} />
                Delete
              </button>
            )}

          </div>
        </div>
      </section>

      {/* ================= KEY METRICS ================= */}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Physical Progress */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Physical Progress
            </span>

            <Activity size={18} className="text-blue-600" />
          </div>

          <p className="mt-4 text-3xl font-extrabold text-[#172B4D]">
            {project.progress || 0}%
          </p>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${physicalProgress}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-slate-400">
            Total physical execution
          </p>

        </div>

        {/* Sanctioned Cost */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sanctioned Cost
            </span>

            <IndianRupee size={18} className="text-emerald-600" />
          </div>

          <p className="mt-4 text-3xl font-extrabold text-[#172B4D]">
            ₹{originalCost > 0
              ? originalCost.toLocaleString()
              : "N/A"}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {revisedCost > originalCost
              ? `Revised to ₹${revisedCost.toLocaleString()} Cr`
              : "Within sanctioned allocation"}
          </p>

        </div>

        {/* Cumulative Expenditure */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Expenditure
            </span>

            <TrendingUp size={18} className="text-blue-600" />
          </div>

          <p className="mt-4 text-3xl font-extrabold text-[#172B4D]">
            ₹{expenditure > 0
              ? expenditure.toLocaleString()
              : "0"} Cr
          </p>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${budgetUtilization}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-slate-400">
            {budgetUtilization}% of budget spent
          </p>

        </div>

        {/* Risk Severity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Risk Severity
            </span>

            <ShieldAlert
              size={18}
              className={
                costVariance > 0
                  ? "text-rose-600"
                  : "text-emerald-600"
              }
            />
          </div>

          <p className="mt-4 text-2xl font-bold text-[#172B4D]">
            {project.risk_level ||
              project.riskLevel ||
              "Low"}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {costVariance > 0
              ? `+${costVariance}% cost overrun recorded`
              : "Expenditure tracking on budget"}
          </p>

        </div>
      </div>

      {/* ================= PROJECT INFORMATION ================= */}

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Timeline and Location */}
        <div className="space-y-6 lg:col-span-2">

          {/* Schedule */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                <CalendarDays
                  size={18}
                  className="text-blue-700"
                />
              </div>

              <h2 className="text-base font-bold text-[#172B4D]">
                Schedule & Milestone Dates
              </h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">

              {/* Start Date */}
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <CalendarDays size={15} />
                  <span>Start Date</span>
                </div>

                <p className="mt-2 font-semibold text-[#172B4D]">
                  {formatDate(
                    project.start_date || project.startDate
                  ) || "Not specified"}
                </p>

              </div>

              {/* Target Completion */}
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <CalendarDays size={15} />
                  <span>Target Completion</span>
                </div>

                <p className="mt-2 font-semibold text-[#172B4D]">
                  {project.target_completion_date ||
                    project.targetCompletionDate ||
                    "TBD"}
                </p>

              </div>

              {/* Revised Completion */}
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <CalendarDays size={15} />
                  <span>Revised Completion</span>
                </div>

                <p
                  className={`mt-2 font-semibold ${
                    project.revised_completion_date
                      ? "text-rose-600"
                      : "text-[#172B4D]"
                  }`}
                >
                  {project.revised_completion_date ||
                    project.revisedCompletionDate ||
                    "On Track"}
                </p>

              </div>

            </div>
          </section>

          {/* Geographic Location */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                <MapPin
                  size={18}
                  className="text-blue-700"
                />
              </div>

              <h2 className="text-base font-bold text-[#172B4D]">
                Geographic Location
              </h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              {/* Jurisdiction */}
              <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">

                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0 text-blue-600"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Jurisdiction
                  </p>

                  <p className="font-semibold text-[#172B4D]">
                    {project.city}, {project.state}
                  </p>

                  {project.pincode && (
                    <p className="mt-1 font-mono text-xs font-medium text-blue-700">
                      PIN Code: {project.pincode}
                    </p>
                  )}
                </div>

              </div>

              {/* GPS Coordinates */}
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

                <p className="text-xs text-slate-500">
                  GPS Coordinates
                </p>

                <p className="mt-1 font-mono text-xs font-semibold text-[#172B4D]">
                  Lat: {project.latitude || "N/A"} | Long:{" "}
                  {project.longitude || "N/A"}
                </p>

                {project.address && (
                  <div className="mt-2 border-t border-slate-200/60 pt-2">

                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Site Address
                    </p>

                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      {project.address}
                    </p>

                  </div>
                )}

              </div>

            </div>
          </section>

        </div>

        {/* ================= AI RISK ANALYSIS ================= */}

        <section className="flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-6 shadow-sm">

          <div>

            {/* AI Header */}
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                <Sparkles
                  size={20}
                  className="text-blue-700"
                />
              </div>

              <div>
                <h2 className="text-base font-bold text-[#172B4D]">
                  AI Early Warning System
                </h2>

                <p className="text-[11px] font-medium text-blue-700">
                  Predictive Risk Assessment
                </p>
              </div>

            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Run predictive ML risk analysis on physical progress,
              spend velocity, and milestone targets.
            </p>

            <div className="mt-5 space-y-3">

              {/* Assessed Risk */}
              <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-white p-3.5">

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Assessed Risk
                  </span>

                  <div className="mt-1">
                    <RiskBadge
                      riskLevel={
                        evalSuccess?.risk_level ||
                        evalSuccess?.riskLevel ||
                        project.risk_level ||
                        project.riskLevel ||
                        "Low"
                      }
                    />
                  </div>
                </div>

                {evalSuccess?.risk_score !== undefined && (
                  <div className="text-right">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Risk Score
                    </span>

                    <p className="mt-0.5 text-lg font-bold text-[#172B4D]">
                      {evalSuccess.risk_score}
                      <span className="text-xs font-normal text-slate-400">
                        /100
                      </span>
                    </p>
                  </div>
                )}

              </div>

              {/* ML Risk Breakdown */}
              {evalSuccess && (
                <div className="grid grid-cols-2 gap-2">

                  {/* Cost Risk */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3">

                    <p className="text-[10px] font-bold uppercase text-slate-500">
                      Cost Overrun Risk
                    </p>

                    <p className="mt-1 text-sm font-bold text-amber-700">
                      {costRisk}%
                    </p>

                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{ width: `${costRisk}%` }}
                      />
                    </div>

                  </div>

                  {/* Schedule Risk */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3">

                    <p className="text-[10px] font-bold uppercase text-slate-500">
                      Schedule Risk
                    </p>

                    <p className="mt-1 text-sm font-bold text-rose-700">
                      {timeRisk}%
                    </p>

                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-rose-500"
                        style={{ width: `${timeRisk}%` }}
                      />
                    </div>

                  </div>

                </div>
              )}

              {/* Early Warnings */}
              {Array.isArray(evalSuccess?.warnings) &&
                evalSuccess.warnings.length > 0 && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5">

                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                      <AlertTriangle size={14} />
                      <span>
                        Early Warnings ({evalSuccess.warnings.length})
                      </span>
                    </div>

                    <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-rose-600">
                      {evalSuccess.warnings.map((warning, idx) => (
                        <li key={idx}>{warning}</li>
                      ))}
                    </ul>

                  </div>
                )}

              {/* Key Risk Factors */}
              {Array.isArray(evalSuccess?.factors) &&
                evalSuccess.factors.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">

                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                      <Activity size={14} />
                      <span>Key Risk Factors</span>
                    </div>

                    <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-amber-700">
                      {evalSuccess.factors.map((factor, idx) => (
                        <li key={idx}>{factor}</li>
                      ))}
                    </ul>

                  </div>
                )}

              {/* Evaluation Success */}
              {evalSuccess && (
                <div className="flex items-center gap-1.5 rounded-xl border border-emerald-100 bg-emerald-50 p-2.5 text-xs font-medium text-emerald-700">

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-emerald-600"
                  />

                  <span>
                    Risk analysis synchronized with PostgreSQL database
                  </span>

                </div>
              )}

            </div>
          </div>

          {/* Evaluate Button */}
          <div className="mt-6 border-t border-blue-100 pt-4">

            <button
              onClick={handleEvaluateRisk}
              disabled={evaluating}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {evaluating ? (
                <>
                  <Loader2
                    size={15}
                    className="animate-spin"
                  />
                  Evaluating Risk with ML...
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  Evaluate Risk with ML
                </>
              )}
            </button>

          </div>

        </section>

      </div>
    </div>
  );
};

export default ProjectDetails;
