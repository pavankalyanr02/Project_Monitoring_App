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

  const [searchTerm, setSearchTerm] =
    useState("");

  const [
    showNotifications,
    setShowNotifications,
  ] = useState(false);

  const [
    showProfile,
    setShowProfile,
  ] = useState(false);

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


    document.addEventListener(
      "mousedown",
      handleClickOutside
    );


    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);


  // Global project search
  const handleSearch = (event) => {

    if (event.key === "Enter") {

      const trimmedSearch =
        searchTerm.trim();


      if (trimmedSearch) {

        navigate(
          `/projects?search=${encodeURIComponent(
            trimmedSearch
          )}`
        );

      } else {

        navigate("/projects");

      }

    }

  };


  // Toggle notification dropdown
  const handleNotifications = () => {

    setShowNotifications(
      (currentState) => !currentState
    );

    setShowProfile(false);

  };


  // View all alerts
  const handleViewAllAlerts = () => {

    setShowNotifications(false);

    navigate("/alerts");

  };


  // Toggle profile dropdown
  const handleProfileClick = () => {

    setShowProfile(
      (currentState) => !currentState
    );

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
            className="text-[#5f7886]"
          />
        );

    }

  };


  return (

    <header className="flex h-[76px] items-center justify-between border-b border-[#d4d9de] bg-[#f3f5f6] px-8">


      {/* Page Branding */}

      <div>

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71808c]">

          Workspace

        </p>


        <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#26323d]">

          Project Overview

        </h1>

      </div>



      {/* Right Side */}

      <div className="flex items-center gap-4">


        {/* Search */}

        <div className="hidden h-11 w-64 items-center gap-3 rounded-2xl border border-[#d4d9de] bg-[#e9edf0] px-4 shadow-sm md:flex">

          <Search
            size={18}
            className="text-[#71808c]"
          />


          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
            onKeyDown={handleSearch}
            className="w-full bg-transparent text-sm text-[#33414c] outline-none placeholder:text-[#81909b]"
          />

        </div>



        {/* Notifications */}

        <div
          ref={notificationRef}
          className="relative"
        >


          <button
            onClick={handleNotifications}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#d4d9de] bg-[#eef1f3] text-[#52616d] shadow-sm transition hover:bg-[#e2e7ea] hover:text-[#26323d]"
          >

            <Bell size={19} />


            {unreadAlerts > 0 && (

              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-[#f3f5f6]">

                {unreadAlerts > 9
                  ? "9+"
                  : unreadAlerts}

              </span>

            )}

          </button>



          {/* Notification Dropdown */}

          {showNotifications && (

            <div className="absolute right-0 top-14 z-50 w-96 overflow-hidden rounded-2xl border border-[#d4d9de] bg-[#f7f8f9] shadow-xl">


              {/* Dropdown Header */}

              <div className="flex items-center justify-between border-b border-[#dce1e5] px-5 py-4">

                <div>

                  <h3 className="font-semibold text-[#26323d]">

                    Notifications

                  </h3>


                  <p className="mt-1 text-xs text-[#71808c]">

                    {unreadAlerts > 0
                      ? `${unreadAlerts} unread notification${
                          unreadAlerts > 1
                            ? "s"
                            : ""
                        }`
                      : "You're all caught up!"}

                  </p>

                </div>


                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6ecef]">

                  <Bell
                    size={18}
                    className="text-[#526b78]"
                  />

                </div>

              </div>



              {/* Alerts */}

              <div className="max-h-[380px] overflow-y-auto">


                {recentAlerts.length > 0 ? (

                  recentAlerts.map((alert) => (

                    <div
                      key={alert.id}
                      className="flex gap-3 border-b border-[#e0e4e7] px-5 py-4 transition hover:bg-[#eef1f3]"
                    >


                      <div className="mt-0.5">

                        {getAlertIcon(alert.type)}

                      </div>



                      <div className="min-w-0 flex-1">


                        <div className="flex items-start justify-between gap-3">


                          <h4 className="text-sm font-semibold text-[#26323d]">

                            {alert.title}

                          </h4>


                          <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#d86a6a]" />

                        </div>



                        <p className="mt-1 text-xs leading-5 text-[#6d7a85]">

                          {alert.message}

                        </p>


                      </div>

                    </div>

                  ))

                ) : (

                  <div className="flex flex-col items-center justify-center px-5 py-12 text-center">


                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e7ecef]">

                      <Bell
                        size={28}
                        className="text-[#8a98a3]"
                      />

                    </div>


                    <p className="mt-3 text-sm font-medium text-[#52616d]">

                      No new notifications

                    </p>


                    <p className="mt-1 text-xs text-[#81909b]">

                      You're all caught up!

                    </p>


                  </div>

                )}

              </div>



              {/* View All */}

              <div className="border-t border-[#dce1e5] p-3">

                <button
                  onClick={handleViewAllAlerts}
                  className="w-full rounded-xl bg-[#dce5e9] px-4 py-2.5 text-sm font-semibold text-[#40515d] transition hover:bg-[#cfdadf]"
                >

                  View All Alerts

                </button>

              </div>


            </div>

          )}

        </div>



        {/* Divider */}

        <div className="h-8 w-px bg-[#d4d9de]" />



        {/* Profile Container */}

        <div
          ref={profileRef}
          className="relative"
        >


          {/* Profile Button */}

          <button
            onClick={handleProfileClick}
            className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-[#e7ebee]"
          >


            {/* Avatar */}

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#526b78] text-white shadow-sm">

              <User size={19} />

            </div>



            {/* User Details */}

            <div className="hidden text-left lg:block">


              <p className="text-sm font-semibold text-[#26323d]">

                {user?.name || "Project Manager"}

              </p>


              <p className="text-xs text-[#71808c]">

                {user?.role || "Viewer"}

              </p>


            </div>



            <ChevronDown
              size={16}
              className={`hidden text-[#71808c] transition lg:block ${
                showProfile
                  ? "rotate-180"
                  : ""
              }`}
            />

          </button>



          {/* Profile Dropdown */}

          {showProfile && (

            <div className="absolute right-0 top-14 z-50 w-80 overflow-hidden rounded-2xl border border-[#d4d9de] bg-[#f7f8f9] shadow-xl">


              {/* User Information */}

              <div className="border-b border-[#dce1e5] p-5">


                <div className="flex items-center gap-3">


                  {/* Avatar */}

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#526b78] text-white">

                    <User size={22} />

                  </div>



                  <div className="min-w-0">


                    <p className="truncate text-sm font-semibold text-[#26323d]">

                      {user?.name ||
                        "Project Manager"}

                    </p>


                    <p className="truncate text-xs text-[#71808c]">

                      {user?.email ||
                        "No email available"}

                    </p>


                  </div>


                </div>



                {/* Role */}

                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#e7ecef] px-3 py-2.5">


                  <Shield
                    size={17}
                    className="text-[#526b78]"
                  />


                  <div>


                    <p className="text-xs text-[#71808c]">

                      Access Role

                    </p>


                    <p className="text-sm font-semibold text-[#40515d]">

                      {user?.role || "Viewer"}

                    </p>


                  </div>


                </div>


              </div>



              {/* Permissions */}

              <div className="border-b border-[#dce1e5] p-5">


                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#71808c]">

                  Your Access

                </p>



                <div className="space-y-2 text-sm text-[#52616d]">


                  <p>

                    {hasPermission(
                      "view_projects"
                    )
                      ? "✓ View Projects"
                      : "✕ View Projects"}

                  </p>


                  <p>

                    {hasPermission(
                      "add_projects"
                    )
                      ? "✓ Add Projects"
                      : "✕ Add Projects"}

                  </p>


                  <p>

                    {hasPermission(
                      "edit_projects"
                    )
                      ? "✓ Edit Projects"
                      : "✕ Edit Projects"}

                  </p>


                  <p>

                    {hasPermission(
                      "delete_projects"
                    )
                      ? "✓ Delete Projects"
                      : "✕ Delete Projects"}

                  </p>


                </div>


              </div>



              {/* Actions */}

              <div className="p-3">


                <button
                  onClick={handleProfile}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#52616d] transition hover:bg-[#e8edef]"
                >

                  <Settings size={18} />

                  Profile Settings

                </button>



                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#b85b5b] transition hover:bg-[#f3e5e5]"
                >

                  <LogOut size={18} />

                  Logout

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