
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  User,
  ChevronDown,
  AlertTriangle,
  CircleAlert,
  Info,
  CheckCircle,
  CheckCircle2,
  XCircle,
  LogOut,
  Shield,
  Settings,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { useAlerts } from "../../context/AlertContext";

const Navbar = () => {
  const {
    user,
    logout,
    hasPermission,
  } = useAuth();

  const {
    alerts,
    unreadAlerts,
  } = useAlerts();

  const [searchTerm, setSearchTerm] = useState("");

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const navigate = useNavigate();

  // Recent unread alerts
  const recentAlerts = alerts
    .filter((alert) => !alert.read)
    .slice(0, 4);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Global project search
  const handleSearch = (event) => {
    if (event.key === "Enter") {
      const trimmedSearch = searchTerm.trim();

      if (trimmedSearch) {
        navigate(
          `/projects?search=${encodeURIComponent(trimmedSearch)}`
        );
      } else {
        navigate("/projects");
      }
    }
  };

  // Toggle notification dropdown
  const handleNotifications = () => {
    setShowNotifications((currentState) => !currentState);
    setShowProfile(false);
  };

  // View all alerts
  const handleViewAllAlerts = () => {
    setShowNotifications(false);
    navigate("/alerts");
  };

  // Toggle profile dropdown
  const handleProfileClick = () => {
    setShowProfile((currentState) => !currentState);
    setShowNotifications(false);
  };

  // Logout
  const handleLogout = () => {
    logout();
    setShowProfile(false);
    navigate("/login");
  };

  // Navigate to profile
  const handleProfile = () => {
    setShowProfile(false);
    navigate("/profile");
  };

  // Alert icons
  const getAlertIcon = (type) => {
    switch (type) {
      case "error":
        return (
          <CircleAlert
            size={18}
            className="text-rose-600"
          />
        );

      case "warning":
        return (
          <AlertTriangle
            size={18}
            className="text-amber-600"
          />
        );

      case "success":
        return (
          <CheckCircle
            size={18}
            className="text-emerald-600"
          />
        );

      default:
        return (
          <Info
            size={18}
            className="text-slate-500"
          />
        );
    }
  };

  return (
    <header className="flex h-[76px] items-center justify-between border-b border-slate-200 bg-slate-50 px-8">

      {/* Page Branding */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          Workspace
        </p>

        <h1 className="mt-1 text-xl font-bold tracking-tight text-[#172B4D]">
          Project Overview
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="hidden h-11 w-64 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm md:flex">
          <Search
            size={18}
            className="text-slate-500"
          />

          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            onKeyDown={handleSearch}
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Notifications */}
        <div
          ref={notificationRef}
          className="relative"
        >
          <button
            onClick={handleNotifications}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-100 hover:text-[#172B4D]"
          >
            <Bell size={19} />

            {unreadAlerts > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-slate-50">
                {unreadAlerts > 9 ? "9+" : unreadAlerts}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-14 z-50 w-96 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">

              {/* Dropdown Header */}
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4">
                <div>
                  <h3 className="text-sm font-bold text-[#172B4D]">
                    Notifications
                  </h3>

                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {unreadAlerts > 0
                      ? `${unreadAlerts} unread notification${
                          unreadAlerts > 1 ? "s" : ""
                        }`
                      : "You're all caught up!"}
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Bell size={18} />
                </div>
              </div>

              {/* Alerts */}
              <div className="max-h-[360px] divide-y divide-slate-100 overflow-y-auto bg-white">
                {recentAlerts.length > 0 ? (
                  recentAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex gap-3 px-5 py-3.5 transition hover:bg-slate-50"
                    >
                      <div className="mt-0.5 shrink-0">
                        {getAlertIcon(alert.type)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="text-xs font-bold text-slate-800">
                            {alert.title}
                          </h4>

                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                        </div>

                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                          {alert.message}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center px-5 py-10 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <Bell size={24} />
                    </div>

                    <p className="mt-3 text-xs font-bold text-slate-700">
                      No new notifications
                    </p>

                    <p className="mt-0.5 text-[11px] text-slate-400">
                      You're all caught up!
                    </p>
                  </div>
                )}
              </div>

              {/* View All */}
              <div className="border-t border-slate-100 bg-slate-50 p-3">
                <button
                  onClick={handleViewAllAlerts}
                  className="w-full cursor-pointer rounded-xl bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                >
                  View All Alerts
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-8 w-px bg-slate-200" />

        {/* Profile Container */}
        <div
          ref={profileRef}
          className="relative"
        >
          {/* Profile Button */}
          <button
            onClick={handleProfileClick}
            className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1.5 transition hover:bg-slate-100"
          >
            {/* Avatar */}
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#172B4D] to-blue-600 text-sm font-bold text-white shadow-md shadow-blue-900/20">
              {user?.name
                ? user.name.charAt(0).toUpperCase()
                : <User size={18} />}
            </div>

            <div className="hidden text-left lg:block">
              <p className="text-sm font-bold leading-tight text-[#172B4D]">
                {user?.name || "Project Manager"}
              </p>

              <p className="text-xs font-medium text-slate-500">
                {user?.role || "Viewer"}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition lg:block ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-14 z-50 w-84 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">

              {/* User Information Header */}
              <div className="border-b border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50/40 p-5">
                <div className="flex items-center gap-3.5">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#172B4D] to-blue-600 text-lg font-bold text-white shadow-md shadow-blue-900/20">
                    {user?.name
                      ? user.name.charAt(0).toUpperCase()
                      : <User size={22} />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user?.name || "Project Manager"}
                      </p>

                      <span
                        className="flex h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100"
                        title="Active Session"
                      />
                    </div>

                    <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                      {user?.email || "No email available"}
                    </p>
                  </div>

                </div>

                {/* Security Clearance & Role Badge */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Shield size={16} />
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-slate-500">
                        System Role
                      </p>

                      <p className="text-xs font-bold text-slate-800">
                        {user?.role || "Viewer"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
                      user?.role === "Admin"
                        ? "bg-blue-100 text-blue-800"
                        : user?.role === "Project Manager"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {user?.role === "Admin"
                      ? "Full Access"
                      : user?.role === "Project Manager"
                      ? "Manager"
                      : "Read-Only"}
                  </span>
                </div>
              </div>

              {/* Permissions List */}
              <div className="border-b border-slate-100 bg-white p-4">
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Your Permissions
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: "view_projects", label: "View Projects" },
                    { id: "add_projects", label: "Add Projects" },
                    { id: "edit_projects", label: "Edit Projects" },
                    { id: "delete_projects", label: "Delete Projects" },
                  ].map((perm) => {
                    const granted = hasPermission(perm.id);

                    return (
                      <div
                        key={perm.id}
                        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium transition ${
                          granted
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60"
                            : "bg-slate-50 text-slate-400 ring-1 ring-slate-200/60 opacity-60"
                        }`}
                      >
                        {granted ? (
                          <CheckCircle2
                            size={13}
                            className="shrink-0 text-emerald-600"
                          />
                        ) : (
                          <XCircle
                            size={13}
                            className="shrink-0 text-slate-400"
                          />
                        )}

                        <span className="truncate">
                          {perm.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-1 bg-white p-2.5">
                <button
                  onClick={handleProfile}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-800"
                >
                  <Settings size={16} className="text-blue-600" />
                  Profile Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut size={16} className="text-rose-500" />
                  Sign Out
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
