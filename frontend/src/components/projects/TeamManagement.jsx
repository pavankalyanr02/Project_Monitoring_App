import { useState } from "react";

import {
  Users,
  Plus,
  Mail,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Trash2,
  X,
} from "lucide-react";

const TeamManagement = ({ projectName }) => {
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Pavan Kalyan R",
      role: "Project Manager",
      email: "pavan@projectmonitor.com",
      workload: 72,
      tasks: 8,
      completedTasks: 5,
      status: "Available",
    },
    {
      id: 2,
      name: "Rahul E",
      role: "Frontend Developer",
      email: "rahul@projectmonitor.com",
      workload: 85,
      tasks: 12,
      completedTasks: 8,
      status: "Busy",
    },
    {
      id: 3,
      name: "Navaneeth S Batni",
      role: "Backend Developer",
      email: "navaneeth@projectmonitor.com",
      workload: 64,
      tasks: 9,
      completedTasks: 6,
      status: "Available",
    },
    {
      id: 4,
      name: "Parmesh S",
      role: "Data Analyst",
      email: "parmesh@projectmonitor.com",
      workload: 58,
      tasks: 7,
      completedTasks: 4,
      status: "Available",
    },
    {
      id: 5,
      name: "Supreeth BK",
      role: "Risk Analyst",
      email: "supreeth@projectmonitor.com",
      workload: 91,
      tasks: 14,
      completedTasks: 9,
      status: "Busy",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    email: "",
  });

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  const getWorkloadColor = (workload) => {
    if (workload >= 85) {
      return "bg-rose-500";
    }

    if (workload >= 70) {
      return "bg-amber-500";
    }

    return "bg-emerald-500";
  };

  const removeMember = (id) => {
    setMembers((currentMembers) =>
      currentMembers.filter(
        (member) => member.id !== id
      )
    );
  };

  const handleAddMember = (event) => {
    event.preventDefault();

    if (
      !newMember.name.trim() ||
      !newMember.role.trim() ||
      !newMember.email.trim()
    ) {
      return;
    }

    const member = {
      id: Date.now(),
      name: newMember.name,
      role: newMember.role,
      email: newMember.email,
      workload: 0,
      tasks: 0,
      completedTasks: 0,
      status: "Available",
    };

    setMembers((currentMembers) => [
      ...currentMembers,
      member,
    ]);

    setNewMember({
      name: "",
      role: "",
      email: "",
    });

    setShowModal(false);
  };

  const availableMembers = members.filter(
    (member) => member.status === "Available"
  ).length;

  const busyMembers = members.filter(
    (member) => member.status === "Busy"
  ).length;

  const averageWorkload =
    members.length > 0
      ? Math.round(
          members.reduce(
            (total, member) =>
              total + member.workload,
            0
          ) / members.length
        )
      : 0;

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col gap-5 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50">

              <Users
                size={20}
                className="text-violet-600"
              />

            </div>


            <div className="min-w-0">

              <h2 className="text-lg font-semibold text-slate-900">
                Team Management
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage members working on{" "}
                {projectName}
              </p>

            </div>

          </div>


          <button
            onClick={() => setShowModal(true)}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
          >

            <Plus size={18} />

            Add Member

          </button>

        </div>


        {/* Team Statistics */}

        <div className="grid border-b border-slate-100 sm:grid-cols-2 lg:grid-cols-4">

          <div className="border-b border-slate-100 px-6 py-5 sm:border-r lg:border-b-0">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Members
            </p>

            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {members.length}
            </p>

          </div>


          <div className="border-b border-slate-100 px-6 py-5 sm:border-r lg:border-b-0">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Available
            </p>

            <div className="mt-2 flex items-center gap-2">

              <span className="text-2xl font-semibold text-emerald-600">
                {availableMembers}
              </span>

              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />

            </div>

          </div>


          <div className="border-b border-slate-100 px-6 py-5 sm:border-r sm:border-b-0">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Busy
            </p>

            <div className="mt-2 flex items-center gap-2">

              <span className="text-2xl font-semibold text-amber-600">
                {busyMembers}
              </span>

              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />

            </div>

          </div>


          <div className="px-6 py-5">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Avg Workload
            </p>

            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {averageWorkload}%
            </p>

          </div>

        </div>


        {/* Members */}

        <div className="divide-y divide-slate-100">

          {members.map((member) => (

            <div
              key={member.id}
              className="
                grid grid-cols-1 gap-5 px-6 py-5 transition hover:bg-slate-50
                sm:grid-cols-2
                xl:grid-cols-[minmax(190px,1.4fr)_minmax(140px,1fr)_minmax(180px,1.2fr)_minmax(110px,0.7fr)_minmax(140px,1fr)_minmax(100px,0.6fr)_40px]
                xl:items-center
              "
            >

              {/* Member Information */}

              <div className="flex min-w-0 items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-sm font-bold text-white shadow-sm">

                  {getInitials(member.name)}

                </div>


                <div className="min-w-0">

                  <div className="flex items-center gap-2">

                    <h3 className="truncate text-sm font-semibold text-slate-900">

                      {member.name}

                    </h3>


                    {member.status === "Available" ? (

                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />

                    ) : (

                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />

                    )}

                  </div>


                  <p className="mt-1 truncate text-xs text-slate-500">

                    {member.role}

                  </p>

                </div>

              </div>


              {/* Role */}

              <div className="flex min-w-0 items-center gap-2">

                <BriefcaseBusiness
                  size={16}
                  className="shrink-0 text-slate-400"
                />

                <span className="truncate text-sm text-slate-600">

                  {member.role}

                </span>

              </div>


              {/* Email */}

              <div className="flex min-w-0 items-center gap-2">

                <Mail
                  size={16}
                  className="shrink-0 text-slate-400"
                />

                <span className="truncate text-sm text-slate-500">

                  {member.email}

                </span>

              </div>


              {/* Assigned Tasks */}

              <div>

                <p className="text-xs text-slate-400">
                  Assigned Tasks
                </p>


                <div className="mt-1 flex items-center gap-2">

                  <span className="text-sm font-semibold text-slate-800">

                    {member.completedTasks}/{member.tasks}

                  </span>


                  <CheckCircle2
                    size={15}
                    className="text-emerald-500"
                  />

                </div>

              </div>


              {/* Workload */}

              <div className="min-w-0">

                <div className="flex items-center justify-between gap-3">

                  <span className="text-xs text-slate-400">
                    Workload
                  </span>


                  <span className="text-xs font-semibold text-slate-700">

                    {member.workload}%

                  </span>

                </div>


                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">

                  <div
                    className={`h-full rounded-full ${getWorkloadColor(
                      member.workload
                    )}`}
                    style={{
                      width: `${member.workload}%`,
                    }}
                  />

                </div>

              </div>


              {/* Status */}

              <div className="flex items-center gap-2 whitespace-nowrap">

                {member.status === "Available" ? (

                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-emerald-500"
                  />

                ) : (

                  <Clock3
                    size={17}
                    className="shrink-0 text-amber-500"
                  />

                )}


                <span
                  className={`text-xs font-semibold ${
                    member.status === "Available"
                      ? "text-emerald-600"
                      : "text-amber-600"
                  }`}
                >

                  {member.status}

                </span>

              </div>


              {/* Remove */}

              <button
                onClick={() =>
                  removeMember(member.id)
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                title="Remove member"
              >

                <Trash2 size={17} />

              </button>

            </div>

          ))}

        </div>


        {/* Footer */}

        <div className="flex flex-col gap-2 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-slate-400">
            Team activity is currently based on project data.
          </p>


          <span className="text-xs font-medium text-slate-500">
            {members.length} Active Members
          </span>

        </div>

      </section>


      {/* Add Member Modal */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">

          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">


            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>

                <h2 className="text-lg font-semibold text-slate-900">
                  Add Team Member
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add a new member to this project.
                </p>

              </div>


              <button
                onClick={() => setShowModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >

                <X size={19} />

              </button>

            </div>


            {/* Form */}

            <form
              onSubmit={handleAddMember}
              className="space-y-5 px-6 py-6"
            >


              {/* Name */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Full Name
                </label>


                <input
                  type="text"
                  value={newMember.name}
                  onChange={(event) =>
                    setNewMember({
                      ...newMember,
                      name: event.target.value,
                    })
                  }
                  placeholder="Enter member name"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Role */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Role
                </label>


                <input
                  type="text"
                  value={newMember.role}
                  onChange={(event) =>
                    setNewMember({
                      ...newMember,
                      role: event.target.value,
                    })
                  }
                  placeholder="Example: Frontend Developer"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Email */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Email
                </label>


                <input
                  type="email"
                  value={newMember.email}
                  onChange={(event) =>
                    setNewMember({
                      ...newMember,
                      email: event.target.value,
                    })
                  }
                  placeholder="member@email.com"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Actions */}

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >

                  Cancel

                </button>


                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >

                  Add Member

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </>
  );
};

export default TeamManagement;