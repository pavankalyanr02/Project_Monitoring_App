import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";

import { useProjects } from "../context/ProjectContext";

const AddProject = () => {
  const navigate = useNavigate();
  const { addProject } = useProjects();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    state: "",
    city: "",
    latitude: "",
    longitude: "",
    status: "Active",
    progress: "",
    riskLevel: "Low",
    startDate: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newProject = {
      ...formData,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      progress: Number(formData.progress),
    };

    addProject(newProject);

    navigate("/projects");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate("/projects")}
        className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-violet-800"
      >
        <ArrowLeft size={18} />
        Back to Projects
      </button>

      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">
          Project Management
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Add New Project
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Create a new project and add it to the monitoring system.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-6 md:grid-cols-2">

          {/* Project Name */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Project Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter project name"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Enter project description"
              className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* State */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              State
            </label>

            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              placeholder="Example: Karnataka"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* City */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              City
            </label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              placeholder="Example: Bengaluru"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* Latitude */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Latitude
            </label>

            <input
              type="number"
              step="any"
              name="latitude"
              value={formData.latitude}
              onChange={handleChange}
              required
              placeholder="Example: 12.9716"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* Longitude */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Longitude
            </label>

            <input
              type="number"
              step="any"
              name="longitude"
              value={formData.longitude}
              onChange={handleChange}
              required
              placeholder="Example: 77.5946"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Project Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Delayed">Delayed</option>
              <option value="Planning">Planning</option>
            </select>
          </div>

          {/* Progress */}
          <div>
            <label className="text-sm font-medium text-slate-700">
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
              placeholder="0 - 100"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* Risk Level */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Risk Level
            </label>

            <select
              name="riskLevel"
              value={formData.riskLevel}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            <Plus size={18} />
            Add Project
          </button>

        </div>
      </form>
    </div>
  );
};

export default AddProject;