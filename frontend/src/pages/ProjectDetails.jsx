import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
} from "lucide-react";
import RiskBadge from "../components/risk/RiskBadge";
import TeamManagement from "../components/projects/TeamManagement";
import TaskManagement from "../components/projects/TaskManagement";
import BudgetManagement from "../components/projects/BudgetManagement";
import { formatDate } from "../utils/formatters";
import { useProjects } from "../context/ProjectContext";
import useAuth from "../hooks/useAuth";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const { projects, deleteProject } = useProjects();
  const { hasPermission } = useAuth();

  const project = projects.find(
    (project) => project.id === Number(projectId)
  );

  const handleDelete = () => {
    // Extra permission protection
    if (!hasPermission("delete_projects")) {
      alert("You do not have permission to delete projects.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    );

    if (!confirmDelete) return;

    deleteProject(project.id);

    navigate("/projects");
  };

  if (!project) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-gray-800">
          Project Not Found
        </h2>

        <p className="mt-2 text-gray-500">
          The project you are looking for does not exist.
        </p>

        <Link
          to="/projects"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">

      {/* Back Button */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-800"
      >
        <ArrowLeft size={18} />
        Back to Projects
      </Link>

      {/* Project Header */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-800">
                {project.name}
              </h1>

              <RiskBadge riskLevel={project.riskLevel} />
            </div>

            <p className="mt-3 max-w-2xl text-gray-600">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {/* Project Status */}
            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                project.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : project.status === "Completed"
                  ? "bg-blue-100 text-blue-700"
                  : project.status === "Delayed"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {project.status}
            </span>

            {/* Edit Project */}
            {hasPermission("edit_projects") && (
              <Link
                to={`/projects/${project.id}/edit`}
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
              >
                <Pencil size={17} />
                Edit Project
              </Link>
            )}

            {/* Delete Project */}
            {hasPermission("delete_projects") && (
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
              >
                <Trash2 size={17} />
                Delete
              </button>
            )}

          </div>

        </div>
      </div>

      {/* Project Information */}
      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">
            Project Information
          </h2>

          <div className="mt-5 space-y-4">

            {/* Location */}
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-violet-600" />

              <div>
                <p className="text-xs text-gray-500">
                  Location
                </p>

                <p className="font-medium text-gray-800">
                  {project.city}, {project.state}
                </p>
              </div>
            </div>

            {/* Start Date */}
            <div className="flex items-center gap-3">
              <CalendarDays
                size={20}
                className="text-violet-600"
              />

              <div>
                <p className="text-xs text-gray-500">
                  Start Date
                </p>

                <p className="font-medium text-gray-800">
                  {formatDate(project.startDate)}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Progress */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">
            Project Progress
          </h2>

          <div className="mt-8 text-center">
            <p className="text-5xl font-bold text-violet-600">
              {project.progress}%
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Overall project completion
            </p>
          </div>

          <div className="mt-6 h-3 w-full rounded-full bg-gray-200">
            <div
              className="h-3 rounded-full bg-violet-600"
              style={{
                width: `${project.progress}%`,
              }}
            />
          </div>
        </div>

      </div>

      {/* Geographic Coordinates */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-800">
          Geographic Location
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Location coordinates used for geographical project monitoring.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">

          {/* Latitude */}
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Latitude
            </p>

            <p className="mt-1 text-lg font-semibold text-gray-800">
              {project.latitude}
            </p>
          </div>

          {/* Longitude */}
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Longitude
            </p>

            <p className="mt-1 text-lg font-semibold text-gray-800">
              {project.longitude}
            </p>
          </div>

        </div>
      </div>

    
           {/* Team Management */}

      <TeamManagement
        projectName={project.name}
      />
      {/* Task Management */}
      
      <div className="mt-6">
      <BudgetManagement projectName={project.name} />
      </div>

      <TaskManagement
         projectName={project.name}
      />
      </div>
  );
};

export default ProjectDetails;