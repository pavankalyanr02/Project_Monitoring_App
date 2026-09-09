import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import { useProjects } from "../context/ProjectContext";

const EditProject = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const { projects, updateProject } = useProjects();

  const project = projects.find(
    (project) => project.id === Number(projectId)
  );

  const [formData, setFormData] = useState({
    name: project?.name || "",
    description: project?.description || "",
    state: project?.state || "",
    city: project?.city || "",
    latitude: project?.latitude || "",
    longitude: project?.longitude || "",
    status: project?.status || "Active",
    progress: project?.progress || 0,
    riskLevel: project?.riskLevel || "Low",
    startDate: project?.startDate || "",
  });

  if (!project) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-gray-800">
          Project Not Found
        </h2>

        <p className="mt-2 text-gray-500">
          The project you are trying to edit does not exist.
        </p>

        <button
          onClick={() => navigate("/projects")}
          className="mt-5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    updateProject(project.id, {
      ...formData,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      progress: Number(formData.progress),
    });

    navigate(`/projects/${project.id}`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(`/projects/${project.id}`)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Edit Project
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update project information and monitoring details.
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">

          {/* Project Name */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-700">
              Project Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* State */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              State
            </label>

            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* City */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              City
            </label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* Latitude */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Latitude
            </label>

            <input
              type="number"
              step="any"
              name="latitude"
              value={formData.latitude}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* Longitude */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Longitude
            </label>

            <input
              type="number"
              step="any"
              name="longitude"
              value={formData.longitude}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Delayed">Delayed</option>
            </select>
          </div>

          {/* Progress */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Progress (%)
            </label>

            <input
              type="number"
              min="0"
              max="100"
              name="progress"
              value={formData.progress}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          {/* Risk Level */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Risk Level
            </label>

            <select
              name="riskLevel"
              value={formData.riskLevel}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-8 flex justify-end gap-3 border-t border-gray-200 pt-5">
          <button
            type="button"
            onClick={() => navigate(`/projects/${project.id}`)}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProject;