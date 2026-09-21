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
import { getProjectById, evaluateProjectRisk as apiEvaluateProjectRisk } from "../services/projectService";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const { projects, loading, deleteProject, updateProject, evaluateProjectRisk } = useProjects();
  const { hasPermission } = useAuth();

  const [evaluating, setEvaluating] = useState(false);
  const [evalSuccess, setEvalSuccess] = useState(null);
  const [currentProject, setCurrentProject] = useState(null);
  const [isFetchingSingle, setIsFetchingSingle] = useState(false);

  useEffect(() => {
    const found = projects.find((p) => p.id === Number(projectId));
    if (found) {
      setCurrentProject(found);
    } else if (!loading) {
      setIsFetchingSingle(true);
      getProjectById(projectId)
        .then((data) => {
          if (data) setCurrentProject(data);
        })
        .catch((err) => console.warn("Failed to fetch project by id:", err))
        .finally(() => setIsFetchingSingle(false));
    }
  }, [projects, projectId, loading]);

  const project = currentProject || projects.find((p) => p.id === Number(projectId));

  const handleDelete = async () => {
    if (!hasPermission("delete_projects")) {
      alert("You do not have permission to delete projects.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${project?.name || 'this project'}"?`
    );

    if (!confirmDelete || !project) return;

    try {
      await deleteProject(project.id);
      navigate("/projects");
    } catch (err) {
      alert("Failed to delete project: " + err.message);
    }
  };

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
        const newRisk = res.risk_level || res.riskLevel || "Medium";
        setCurrentProject((prev) => prev ? { ...prev, risk_level: newRisk, riskLevel: newRisk } : prev);
        if (updateProject) {
          updateProject(project.id, { risk_level: newRisk, riskLevel: newRisk });
        }
      }
    } catch (err) {
      alert("Risk evaluation failed: " + (err.response?.data?.detail || err.message));
    } finally {
      setEvaluating(false);
    }
  };

  if (loading || isFetchingSingle) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
        <Loader2 className="h-9 w-9 animate-spin text-violet-600" />
        <p className="mt-4 text-sm font-semibold text-slate-700">Loading Infrastructure Asset Details...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">
          Project Not Found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          The infrastructure project with ID #{projectId} does not exist or has been removed.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </div>
    );
  }

  const originalCost = Number(project.original_cost || project.originalCost || 0);
  const revisedCost = Number(project.revised_cost || project.revisedCost || originalCost);
  const expenditure = Number(project.cumulative_expenditure || project.cumulativeExpenditure || 0);
  const costVariance = revisedCost > originalCost && originalCost > 0 
    ? Math.round(((revisedCost - originalCost) / originalCost) * 100) 
    : 0;
  const budgetUtilization = originalCost > 0 ? Math.min(100, Math.round((expenditure / originalCost) * 100)) : 0;

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      {/* Back Button */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800 transition"
      >
        <ArrowLeft size={16} />
        Back to Projects Directory
      </Link>

      {/* Project Header Banner */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 md:p-8 shadow-sm">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                {project.name}
              </h1>
              <RiskBadge riskLevel={project.risk_level || project.riskLevel || "Low"} />
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              {project.description || "Monitored infrastructure asset under central/state capital oversight."}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 pt-1">
              {project.agency && (
                <span className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-slate-700">
                  <Building2 size={14} className="text-slate-500" />
                  {project.agency}
                </span>
              )}
              {project.project_id && (
                <span className="rounded-lg bg-violet-50 px-3 py-1 font-mono text-violet-700">
                  Ref ID: #{project.project_id}
                </span>
              )}
              <span className="rounded-lg bg-slate-50 px-3 py-1 text-slate-600">
                {project.city}, {project.state}
              </span>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-xl px-4 py-2 text-xs font-bold tracking-wide uppercase ${
                project.status === "Active"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : project.status === "Completed"
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : project.status === "Delayed"
                  ? "bg-rose-50 text-rose-700 border border-rose-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}
            >
              {project.status || "Active"}
            </span>

            {hasPermission("edit_projects") && (
              <Link
                to={`/projects/${project.id}/edit`}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-violet-700 transition"
              >
                <Pencil size={15} />
                Edit Project
              </Link>
            )}

            {hasPermission("delete_projects") && (
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 transition"
              >
                <Trash2 size={15} />
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Physical Progress */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Physical Progress</span>
            <Activity size={18} className="text-violet-600" />
          </div>
          <p className="mt-4 text-3xl font-extrabold text-slate-900">{project.progress || 0}%</p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-500"
              style={{ width: `${project.progress || 0}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">Total physical execution</p>
        </div>

        {/* Sanctioned Cost */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Sanctioned Cost</span>
            <IndianRupee size={18} className="text-emerald-600" />
          </div>
          <p className="mt-4 text-3xl font-extrabold text-slate-900">
            ₹{originalCost > 0 ? originalCost.toLocaleString() : "N/A"}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {revisedCost > originalCost ? `Revised to ₹${revisedCost.toLocaleString()} Cr` : "Within sanctioned allocation"}
          </p>
        </div>

        {/* Cumulative Expenditure */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Expenditure</span>
            <TrendingUp size={18} className="text-blue-600" />
          </div>
          <p className="mt-4 text-3xl font-extrabold text-slate-900">
            ₹{expenditure > 0 ? expenditure.toLocaleString() : "0"} Cr
          </p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${budgetUtilization}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">{budgetUtilization}% of budget spent</p>
        </div>

        {/* Cost & Timeline Risk */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Risk Severity</span>
            <ShieldAlert size={18} className={costVariance > 0 ? "text-rose-600" : "text-emerald-600"} />
          </div>
          <p className="mt-4 text-2xl font-bold text-slate-900">
            {project.risk_level || project.riskLevel || "Low"}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {costVariance > 0 ? `+${costVariance}% cost overrun recorded` : "Expenditure tracking on budget"}
          </p>
        </div>
      </div>

      {/* Project Intelligence & Detailed Information */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Timeline & Coordinates (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Schedule & Milestone Dates</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <CalendarDays size={15} />
                  <span>Start Date</span>
                </div>
                <p className="mt-2 font-semibold text-slate-800">
                  {formatDate(project.start_date || project.startDate) || "Not specified"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <CalendarDays size={15} />
                  <span>Target Completion</span>
                </div>
                <p className="mt-2 font-semibold text-slate-800">
                  {project.target_completion_date || project.targetCompletionDate || "TBD"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                  <CalendarDays size={15} />
                  <span>Revised Completion</span>
                </div>
                <p className={`mt-2 font-semibold ${project.revised_completion_date ? "text-rose-600" : "text-slate-800"}`}>
                  {project.revised_completion_date || project.revisedCompletionDate || "On Track"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Geographic Location</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
                <MapPin size={20} className="text-violet-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">Jurisdiction</p>
                  <p className="font-semibold text-slate-800">{project.city}, {project.state}</p>
                  {project.pincode && (
                    <p className="text-xs font-mono text-violet-700 font-medium mt-1">
                      PIN Code: {project.pincode}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs text-slate-500">GPS Coordinates</p>
                <p className="font-mono text-xs font-semibold text-slate-800 mt-1">
                  Lat: {project.latitude || "N/A"} | Long: {project.longitude || "N/A"}
                </p>
                {project.address && (
                  <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Site Address</p>
                    <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">{project.address}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* AI Predictive Risk Card (1 col) */}
        <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/70 to-purple-50/40 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-violet-600" />
              <h2 className="text-base font-bold text-violet-950">AI Early Warning System</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Run predictive ML risk analysis on physical progress, spend velocity, and milestone targets.
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-xl bg-white/80 p-3.5 border border-violet-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Assessed Risk</span>
                  <div className="mt-1">
                    <RiskBadge riskLevel={evalSuccess?.risk_level || evalSuccess?.riskLevel || project.risk_level || project.riskLevel || "Low"} />
                  </div>
                </div>
                {evalSuccess?.risk_score !== undefined && (
                  <div className="text-right">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Risk Score</span>
                    <p className="text-lg font-bold text-slate-900 mt-0.5">{evalSuccess.risk_score}<span className="text-xs text-slate-400 font-normal">/100</span></p>
                  </div>
                )}
              </div>

              {evalSuccess && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-white/80 p-2.5 border border-violet-100">
                    <p className="text-[10px] uppercase font-bold text-slate-500">Cost Overrun Risk</p>
                    <p className="text-sm font-bold text-amber-700 mt-0.5">
                      {Math.round((evalSuccess.cost_risk || 0) * 100)}%
                    </p>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{ width: `${Math.min(100, Math.round((evalSuccess.cost_risk || 0) * 100))}%` }}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/80 p-2.5 border border-violet-100">
                    <p className="text-[10px] uppercase font-bold text-slate-500">Schedule Risk</p>
                    <p className="text-sm font-bold text-rose-700 mt-0.5">
                      {Math.round((evalSuccess.time_risk || 0) * 100)}%
                    </p>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-rose-500"
                        style={{ width: `${Math.min(100, Math.round((evalSuccess.time_risk || 0) * 100))}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {Array.isArray(evalSuccess?.warnings) && evalSuccess.warnings.length > 0 && (
                <div className="rounded-xl bg-rose-50/80 p-3.5 border border-rose-200">
                  <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold">
                    <AlertTriangle size={14} />
                    <span>Early Warnings ({evalSuccess.warnings.length})</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-rose-600 list-disc list-inside">
                    {evalSuccess.warnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(evalSuccess?.factors) && evalSuccess.factors.length > 0 && (
                <div className="rounded-xl bg-amber-50/80 p-3.5 border border-amber-200">
                  <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold">
                    <Activity size={14} />
                    <span>Key Risk Factors</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-amber-700 list-disc list-inside">
                    {evalSuccess.factors.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {evalSuccess && (
                <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-medium bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  <span>Risk analysis synchronized with PostgreSQL database</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-violet-100">
            <button
              onClick={handleEvaluateRisk}
              disabled={evaluating}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-violet-600/20 hover:bg-violet-700 transition disabled:opacity-70 cursor-pointer"
            >
              {evaluating ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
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
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;