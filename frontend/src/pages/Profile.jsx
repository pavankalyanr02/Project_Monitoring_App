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

  const [name, setName] = useState(
    user?.name || ""
  );

  const [email, setEmail] = useState(
    user?.email || ""
  );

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
        className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-800"
      >
        <ArrowLeft size={18} />
        Back
      </button>


      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">
          Account Settings
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Profile Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your personal information and view your account access.
        </p>
      </div>


      {/* Profile Card */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Profile Header */}
        <div className="border-b border-slate-100 p-6">

          <div className="flex items-center gap-4">

            {/* Avatar */}
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-sm">

              <User size={30} />

            </div>


            <div>

              <h2 className="text-xl font-semibold text-slate-900">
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

            <label className="mb-2 block text-sm font-medium text-slate-700">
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
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                placeholder="Enter your name"
              />

            </div>

          </div>


          {/* Email */}
          <div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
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
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                placeholder="Enter your email"
              />

            </div>

          </div>


          {/* Role */}
          <div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Account Role
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3">

              <Shield
                size={19}
                className="text-violet-600"
              />

              <div>

                <p className="text-sm font-semibold text-violet-700">
                  {user?.role || "Viewer"}
                </p>

                <p className="text-xs text-violet-500">
                  Your permissions are determined by your account role.
                </p>

              </div>

            </div>

          </div>


          {/* Save Button */}
          <div className="flex justify-end border-t border-slate-100 pt-6">

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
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