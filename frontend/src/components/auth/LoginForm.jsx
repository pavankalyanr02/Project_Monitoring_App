import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight } from "lucide-react";
import useAuth from "../../hooks/useAuth";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  // Temporary frontend test users
  const users = [
    {
      name: "Project Admin",
      email: "admin@test.com",
      password: "admin123",
      role: "Admin",
    },
    {
      name: "Project Manager",
      email: "manager@test.com",
      password: "manager123",
      role: "Project Manager",
    },
    {
      name: "Project Viewer",
      email: "viewer@test.com",
      password: "viewer123",
      role: "Viewer",
    },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // Find matching user
    const matchedUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password
    );

    if (!matchedUser) {
      alert("Invalid email or password.");
      return;
    }

    // Remove password before storing user data
    const userData = {
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
    };

    // Temporary frontend token
    const temporaryToken = `project-monitor-${matchedUser.role
      .toLowerCase()
      .replace(/\s/g, "-")}-token`;

    login(userData, temporaryToken);

    navigate("/dashboard");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl backdrop-blur-xl sm:p-10"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/15">
          <LockKeyhole
            size={22}
            className="text-purple-400"
          />
        </div>

        <h1 className="text-3xl font-bold text-white">
          Welcome back
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Sign in to access your Project Monitoring workspace.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-5">

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Email address
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/50 px-4 transition focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/20">
            <Mail
              size={19}
              className="text-slate-500"
            />

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Password
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/50 px-4 transition focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/20">
            <LockKeyhole
              size={19}
              className="text-slate-500"
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
            />
          </div>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-purple-500 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-400 hover:shadow-lg hover:shadow-purple-500/20"
        >
          Sign in

          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>

      </div>

      {/* Test Accounts */}
      <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950/40 p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Demo Accounts
        </p>

        <div className="space-y-2 text-xs text-slate-400">

          <p>
            <span className="font-semibold text-purple-400">
              Admin:
            </span>{" "}
            admin@test.com / admin123
          </p>

          <p>
            <span className="font-semibold text-blue-400">
              Manager:
            </span>{" "}
            manager@test.com / manager123
          </p>

          <p>
            <span className="font-semibold text-emerald-400">
              Viewer:
            </span>{" "}
            viewer@test.com / viewer123
          </p>

        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 border-t border-slate-800 pt-5">
        <p className="text-center text-xs text-slate-500">
          Project Monitor • Management System
        </p>
      </div>
    </form>
  );
};

export default LoginForm;