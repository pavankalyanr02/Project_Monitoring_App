
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Search,
  Compass,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { useProjects } from "../context/ProjectContext";
import {
  getAllStates,
  getCitiesByState,
  getCityCoordinates,
  getCityDefaultPincode,
} from "../data/indianLocations";
import { geocodeAddressAndPincode } from "../services/geocodingService";
import LocationPickerMap from "../components/common/LocationPickerMap";

const inputClasses =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const EditProject = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const { projects, updateProject } = useProjects();

  const project = projects.find(
    (project) => project.id === Number(projectId)
  );

  const allStates = getAllStates();

  const [formData, setFormData] = useState({
    name: project?.name || "",
    description: project?.description || "",
    state: project?.state || "Karnataka",
    city: project?.city || "Bengaluru",
    address: project?.address || "",
    pincode: project?.pincode || "",
    latitude: project?.latitude || 12.9716,
    longitude: project?.longitude || 77.5946,
    status: project?.status || "Active",
    progress: project?.progress ?? 0,
    riskLevel: project?.riskLevel || project?.risk_level || "Low",
    startDate: project?.startDate
      ? project.startDate.substring(0, 10)
      : project?.start_date
      ? project.start_date.substring(0, 10)
      : "",
  });

  const [isLocating, setIsLocating] = useState(false);
  const [locateStatus, setLocateStatus] = useState(null);

  // Sync formData if project loads asynchronously from API
  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name || "",
        description: project.description || "",
        state: project.state || "Karnataka",
        city: project.city || "Bengaluru",
        address: project.address || "",
        pincode: project.pincode || "",
        latitude: project.latitude || 12.9716,
        longitude: project.longitude || 78.9629,
        status: project.status || "Active",
        progress: project.progress ?? 0,
        riskLevel: project.riskLevel || project.risk_level || "Low",
        startDate: project.startDate
          ? project.startDate.substring(0, 10)
          : project.start_date
          ? project.start_date.substring(0, 10)
          : "",
      });
    }
  }, [project]);

  if (!project && projects.length > 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <AlertCircle size={22} />
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Project Not Found
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          The project you are trying to edit does not exist or has been removed.
        </p>

        <button
          onClick={() => navigate("/projects")}
          className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  // Dependent city list based on selected state
  const rawCities = getCitiesByState(formData.state);

  const cityInList = rawCities.some(
    (c) => c.name.toLowerCase() === (formData.city || "").toLowerCase()
  );

  const availableCities =
    !cityInList && formData.city
      ? [
          {
            name: formData.city,
            lat: formData.latitude,
            lng: formData.longitude,
            pincode: formData.pincode,
          },
          ...rawCities,
        ]
      : rawCities;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleStateChange = (event) => {
    const selectedState = event.target.value;
    const cities = getCitiesByState(selectedState);

    const firstCity = cities[0] || {
      name: "",
      lat: 20.5937,
      lng: 78.9629,
      pincode: "",
    };

    setFormData((currentData) => ({
      ...currentData,
      state: selectedState,
      city: firstCity.name,
      pincode: firstCity.pincode || currentData.pincode,
      latitude: firstCity.lat,
      longitude: firstCity.lng,
    }));

    setLocateStatus(null);
  };

  const handleCityChange = (event) => {
    const selectedCity = event.target.value;
    const coords = getCityCoordinates(formData.state, selectedCity);
    const defaultPin = getCityDefaultPincode(formData.state, selectedCity);

    setFormData((currentData) => ({
      ...currentData,
      city: selectedCity,
      pincode: defaultPin || currentData.pincode,
      latitude: coords.lat,
      longitude: coords.lng,
    }));

    setLocateStatus(null);
  };

  const handleLocationChange = (lat, lng) => {
    setFormData((currentData) => ({
      ...currentData,
      latitude: lat,
      longitude: lng,
    }));
  };

  // Find coordinates based on Address & Pincode
  const handleLocateOnMap = async () => {
    if (!formData.address && !formData.pincode && !formData.city) {
      setLocateStatus({
        type: "error",
        message:
          "Please enter a Site Address, PIN code, or select a City first.",
      });
      return;
    }

    try {
      setIsLocating(true);

      setLocateStatus({
        type: "info",
        message: `Searching map for "${[
          formData.address,
          formData.pincode,
          formData.city,
        ]
          .filter(Boolean)
          .join(", ")}"...`,
      });

      const res = await geocodeAddressAndPincode({
        address: formData.address,
        pincode: formData.pincode,
        city: formData.city,
        state: formData.state,
      });

      if (res.success) {
        setFormData((prev) => ({
          ...prev,
          latitude: res.lat,
          longitude: res.lng,
          ...(res.pincode && !prev.pincode
            ? { pincode: res.pincode }
            : {}),
        }));

        setLocateStatus({
          type: "success",
          message: `✓ Pinpointed on map: ${res.lat.toFixed(
            4
          )}° N, ${res.lng.toFixed(4)}° E (${
            res.displayName?.split(",").slice(0, 3).join(",") || res.city
          })`,
        });
      } else {
        setLocateStatus({
          type: "error",
          message:
            "Could not find exact street coordinates. You can click or drag the pin on the map to set the exact site.",
        });
      }
    } catch (err) {
      setLocateStatus({
        type: "error",
        message: "Geocoding error: " + err.message,
      });
    } finally {
      setIsLocating(false);
    }
  };

  // Reverse geocoded address from pin marker
  const handleAddressDetected = (details) => {
    setFormData((prev) => ({
      ...prev,
      address: details.road
        ? `${details.road}, ${details.city || prev.city}`
        : details.addressString || prev.address,
      pincode: details.pincode || prev.pincode,
    }));

    setLocateStatus({
      type: "success",
      message: "✓ Updated address & PIN code from pinned location.",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    updateProject(project.id, {
      ...formData,
      address: formData.address.trim(),
      pincode: formData.pincode.trim(),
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
          onClick={() => navigate(`/projects/${project?.id || ""}`)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
        </button>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            Project Management
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Edit Project
          </h1>

          <p className="text-sm text-slate-500">
            Update project location, address details, postal PIN code, and milestones.
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {/* Project Name */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">
              Project Name <span className="text-rose-500">*</span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">
              Description <span className="text-rose-500">*</span>
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              required
              className={`${inputClasses} resize-none`}
            />
          </div>

          {/* State Dropdown */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              State / Union Territory{" "}
              <span className="text-rose-500">*</span>
            </label>

            <select
              name="state"
              value={formData.state}
              onChange={handleStateChange}
              required
              className={inputClasses}
            >
              <option value="">Select State / UT</option>

              {allStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* City Dropdown */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              City <span className="text-rose-500">*</span>
            </label>

            <select
              name="city"
              value={formData.city}
              onChange={handleCityChange}
              required
              disabled={!formData.state}
              className={`${inputClasses} disabled:bg-slate-50 disabled:text-slate-400`}
            >
              <option value="">
                {formData.state ? "Select City" : "Select State first"}
              </option>

              {availableCities.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Postal PIN Code */}
          <div>
            <label className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <span>Postal PIN Code</span>
              <span className="text-xs font-normal text-slate-400">
                6 digits
              </span>
            </label>

            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              maxLength={6}
              placeholder="e.g. 560001"
              className={`${inputClasses} font-mono`}
            />
          </div>

          {/* Site Address */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Site Address / Locality / Landmark
            </label>

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="e.g. Outer Ring Road, Phase 2"
              className={inputClasses}
            />
          </div>

          {/* Geocoding Action Card */}
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/80 via-slate-50 to-white p-5 md:col-span-2">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Compass size={18} />
                  </div>

                  <span className="text-sm font-semibold text-slate-900">
                    Find Location on Map
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Automatically pinpoints GPS coordinates using your Address,
                  PIN Code, and City.
                </p>
              </div>

              <button
                type="button"
                onClick={handleLocateOnMap}
                disabled={isLocating}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLocating ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Search size={15} />
                )}

                {isLocating
                  ? "Finding Coordinates..."
                  : "Locate Address on Map"}
              </button>
            </div>

            {locateStatus && (
              <div
                className={`mt-4 flex items-center gap-2 rounded-xl border px-3 py-3 text-xs font-medium ${
                  locateStatus.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : locateStatus.type === "error"
                    ? "border-rose-200 bg-rose-50 text-rose-800"
                    : "border-blue-200 bg-blue-50 text-blue-800"
                }`}
              >
                {locateStatus.type === "success" ? (
                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-emerald-600"
                  />
                ) : locateStatus.type === "error" ? (
                  <AlertCircle
                    size={15}
                    className="shrink-0 text-rose-600"
                  />
                ) : (
                  <Loader2
                    size={15}
                    className="shrink-0 animate-spin text-blue-600"
                  />
                )}

                <span>{locateStatus.message}</span>
              </div>
            )}
          </div>

          {/* Interactive Map */}
          <div className="md:col-span-2">
            <LocationPickerMap
              latitude={formData.latitude}
              longitude={formData.longitude}
              cityName={formData.city}
              stateName={formData.state}
              onLocationChange={handleLocationChange}
              onAddressDetected={handleAddressDetected}
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Project Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClasses}
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Delayed">Delayed</option>
            </select>
          </div>

          {/* Progress */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Progress (%) <span className="text-rose-500">*</span>
            </label>

            <input
              type="number"
              min="0"
              max="100"
              name="progress"
              value={formData.progress}
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </div>

          {/* Risk Level */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Risk Level
            </label>

            <select
              name="riskLevel"
              value={formData.riskLevel}
              onChange={handleChange}
              className={inputClasses}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Start Date <span className="text-rose-500">*</span>
            </label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={() => navigate(`/projects/${project?.id || ""}`)}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProject;
