import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Search,
  MapPin,
  Building2,
  Mail,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Compass,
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

const AddProject = () => {
  const navigate = useNavigate();
  const { addProject } = useProjects();

  const allStates = getAllStates();
  const defaultState = "Karnataka";
  const defaultCities = getCitiesByState(defaultState);
  const defaultCity = defaultCities[0] || {
    name: "Bengaluru",
    lat: 12.9716,
    lng: 77.5946,
    pincode: "560001",
  };

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    state: defaultState,
    city: defaultCity.name,
    address: "",
    pincode: defaultCity.pincode || "560001",
    latitude: defaultCity.lat,
    longitude: defaultCity.lng,
    status: "Active",
    progress: "",
    riskLevel: "Low",
    startDate: "",
  });

  const [isLocating, setIsLocating] = useState(false);
  const [locateStatus, setLocateStatus] = useState(null);

  const availableCities = getCitiesByState(formData.state);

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

  // Find location coordinates automatically from Address & Pincode
  const handleLocateOnMap = async () => {
    if (!formData.address && !formData.pincode && !formData.city) {
      setLocateStatus({
        type: "error",
        message: "Please enter a Site Address, PIN code, or select a City first.",
      });
      return;
    }

    try {
      setIsLocating(true);
      setLocateStatus({
        type: "info",
        message: `Searching map for "${[formData.address, formData.pincode, formData.city]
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
          ...(res.pincode && !prev.pincode ? { pincode: res.pincode } : {}),
        }));

        setLocateStatus({
          type: "success",
          message: `✓ Pinpointed on map: ${res.lat.toFixed(4)}° N, ${res.lng.toFixed(
            4
          )}° E (${res.displayName?.split(",").slice(0, 3).join(",") || res.city})`,
        });
      } else {
        setLocateStatus({
          type: "error",
          message:
            "Could not find exact street coordinates. Map was centered on city; you can click or drag the pin to set the exact site.",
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

  // Reverse geocode detected address from user pin movement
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
      message: `✓ Updated address & PIN code from pinned coordinates.`,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newProject = {
      ...formData,
      address: formData.address.trim(),
      pincode: formData.pincode.trim(),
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
          Create an infrastructure project with address details, postal PIN code, and interactive map pinning.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm"
      >
        <div className="grid gap-6 md:grid-cols-2">

          {/* Project Name */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Project Name <span className="text-rose-500">*</span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Bengaluru Metro Phase 3 Corridor Construction"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Description <span className="text-rose-500">*</span>
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Provide a comprehensive summary of project scope, engineering milestones, and objectives..."
              className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {/* State Dropdown */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              State / Union Territory <span className="text-rose-500">*</span>
            </label>

            <select
              name="state"
              value={formData.state}
              onChange={handleStateChange}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            >
              <option value="">Select State / UT</option>
              {allStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* City Dropdown (Dependent on State) */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              City <span className="text-rose-500">*</span>
            </label>

            <select
              name="city"
              value={formData.city}
              onChange={handleCityChange}
              required
              disabled={!formData.state}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-slate-50 disabled:text-slate-400"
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
            <label className="flex items-center justify-between text-sm font-medium text-slate-700">
              <span>Postal PIN Code <span className="text-rose-500">*</span></span>
              <span className="text-xs text-slate-400">6 digits</span>
            </label>

            <div className="relative mt-2">
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                maxLength={6}
                placeholder="e.g. 560001"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-mono outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>
          </div>

          {/* Site Address / Landmark */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Site Address / Locality / Landmark
            </label>

            <div className="relative mt-2">
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. Outer Ring Road, Phase 2, Marathahalli"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>
          </div>

          {/* Geocoding Action Card: Find Location based on Address & Pincode */}
          <div className="md:col-span-2 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50/70 via-purple-50/40 to-slate-50 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Compass size={18} className="text-violet-600" />
                  <span className="text-sm font-semibold text-slate-800">
                    Find Location on Map
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Automatically pinpoints exact GPS coordinates using your entered Address, PIN Code, and City.
                </p>
              </div>

              <button
                type="button"
                onClick={handleLocateOnMap}
                disabled={isLocating}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-violet-700 transition disabled:opacity-60"
              >
                {isLocating ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Search size={15} />
                )}
                {isLocating ? "Finding Coordinates..." : "Locate Address on Map"}
              </button>
            </div>

            {/* Geocode feedback banner */}
            {locateStatus && (
              <div
                className={`mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
                  locateStatus.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : locateStatus.type === "error"
                    ? "bg-rose-50 text-rose-800 border border-rose-200"
                    : "bg-blue-50 text-blue-800 border border-blue-200"
                }`}
              >
                {locateStatus.type === "success" ? (
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                ) : locateStatus.type === "error" ? (
                  <AlertCircle size={15} className="shrink-0 text-rose-600" />
                ) : (
                  <Loader2 size={15} className="shrink-0 animate-spin text-blue-600" />
                )}
                <span className="truncate">{locateStatus.message}</span>
              </div>
            )}
          </div>

          {/* Interactive Map Location Picker */}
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
            </select>
          </div>

          {/* Progress */}
          <div>
            <label className="text-sm font-medium text-slate-700">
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
              placeholder="e.g. 45"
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
              Start Date <span className="text-rose-500">*</span>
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

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 shadow-sm"
          >
            <Plus size={18} />
            Create Project
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProject;