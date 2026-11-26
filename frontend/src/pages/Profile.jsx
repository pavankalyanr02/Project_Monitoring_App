
import { useState } from "react";
import {
  User,
  Mail,
  Shield,
  Save,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleSubmit = (event) => {
    event.preventDefault();

    updateProfile({
      name,
      email,
    });

    // Frontend only for now
    alert("Profile updated successfully!");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Header */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
          Account Settings
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#172B4D]">
          Profile Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your personal information and view your account access.
        </p>
      </div>

      {/* Profile Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Profile Header */}
        <div className="border-b border-slate-100 p-6">
          <div className="flex items-center gap-4">

            {/* Avatar */}
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#172B4D] to-blue-600 text-white shadow-md shadow-blue-900/15">
              <User size={30} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#172B4D]">
                {user?.name || "User"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {user?.email || "No email available"}
              </p>
            </div>

          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-6"
        >

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Account Role
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3">
              <Shield
                size={19}
                className="shrink-0 text-blue-700"
              />

              <div>
                <p className="text-sm font-bold text-[#172B4D]">
                  {user?.role || "Viewer"}
                </p>

                <p className="text-xs text-slate-500">
                  Your permissions are determined by your account role.
                </p>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end border-t border-slate-100 pt-6">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Save size={18} />
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Profile;
