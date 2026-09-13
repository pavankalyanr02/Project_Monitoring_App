import { useState } from "react";

import {
  ListTodo,
  Plus,
  Trash2,
  CalendarDays,
  User,
  CheckCircle2,
  Clock3,
  CircleDashed,
  X,
} from "lucide-react";

const TaskManagement = ({ projectName }) => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Gather project requirements",
      assignedTo: "Pavan Kalyan R",
      priority: "High",
      status: "Completed",
      dueDate: "2026-09-15",
      progress: 100,
    },
    {
      id: 2,
      title: "Design system architecture",
      assignedTo: "Navaneeth S Batni",
      priority: "High",
      status: "In Progress",
      dueDate: "2026-09-20",
      progress: 70,
    },
    {
      id: 3,
      title: "Develop frontend interface",
      assignedTo: "Rahul E",
      priority: "Medium",
      status: "In Progress",
      dueDate: "2026-09-25",
      progress: 55,
    },
    {
      id: 4,
      title: "Prepare risk assessment report",
      assignedTo: "Supreeth BK",
      priority: "Critical",
      status: "Pending",
      dueDate: "2026-09-28",
      progress: 0,
    },
    {
      id: 5,
      title: "Analyze project data",
      assignedTo: "Parmesh S",
      priority: "Low",
      status: "Pending",
      dueDate: "2026-10-02",
      progress: 10,
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    assignedTo: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });


  // Add Task
  const handleAddTask = (event) => {
    event.preventDefault();

    if (
      !newTask.title.trim() ||
      !newTask.assignedTo.trim() ||
      !newTask.dueDate
    ) {
      return;
    }

    const task = {
      id: Date.now(),
      ...newTask,
      progress:
        newTask.status === "Completed"
          ? 100
          : newTask.status === "In Progress"
          ? 50
          : 0,
    };

    setTasks((currentTasks) => [
      ...currentTasks,
      task,
    ]);

    setNewTask({
      title: "",
      assignedTo: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });

    setShowModal(false);
  };


  // Delete Task
  const deleteTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.filter(
        (task) => task.id !== id
      )
    );
  };


  // Change Status
  const changeTaskStatus = (
    taskId,
    newStatus
  ) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            status: newStatus,

            progress:
              newStatus === "Completed"
                ? 100
                : newStatus === "In Progress"
                ? Math.max(task.progress, 50)
                : 0,
          };
        }

        return task;
      })
    );
  };


  // Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;


  // Priority Styles
  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "Critical":
        return "bg-rose-50 text-rose-700 border-rose-200";

      case "High":
        return "bg-orange-50 text-orange-700 border-orange-200";

      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-200";

      default:
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
  };


  // Status Styles
  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700";

      case "In Progress":
        return "bg-blue-50 text-blue-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };


  // Progress Color
  const getProgressColor = (progress) => {
    if (progress === 100) {
      return "bg-emerald-500";
    }

    if (progress >= 50) {
      return "bg-blue-500";
    }

    return "bg-slate-400";
  };


  return (
    <>
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col gap-5 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">

              <ListTodo
                size={20}
                className="text-blue-600"
              />

            </div>


            <div>

              <h2 className="text-lg font-semibold text-slate-900">
                Task Management
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track tasks and project activities for{" "}
                {projectName}
              </p>

            </div>

          </div>


          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >

            <Plus size={18} />

            Add Task

          </button>

        </div>


        {/* Statistics */}

        <div className="grid border-b border-slate-100 sm:grid-cols-4">

          <div className="border-b border-slate-100 px-6 py-5 sm:border-b-0 sm:border-r">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Tasks
            </p>

            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {totalTasks}
            </p>

          </div>


          <div className="border-b border-slate-100 px-6 py-5 sm:border-b-0 sm:border-r">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Completed
            </p>

            <p className="mt-2 text-2xl font-semibold text-emerald-600">
              {completedTasks}
            </p>

          </div>


          <div className="border-b border-slate-100 px-6 py-5 sm:border-b-0 sm:border-r">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              In Progress
            </p>

            <p className="mt-2 text-2xl font-semibold text-blue-600">
              {inProgressTasks}
            </p>

          </div>


          <div className="px-6 py-5">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Pending
            </p>

            <p className="mt-2 text-2xl font-semibold text-slate-600">
              {pendingTasks}
            </p>

          </div>

        </div>


        {/* Task List */}

        <div className="divide-y divide-slate-100">

          {tasks.map((task) => (

            <div
              key={task.id}
              className="flex flex-col gap-5 px-6 py-5 transition hover:bg-slate-50 xl:flex-row xl:items-center"
            >

              {/* Task Name */}

              <div className="min-w-[250px] flex-1">

                <h3 className="text-sm font-semibold text-slate-900">
                  {task.title}
                </h3>


                <div className="mt-2 flex flex-wrap items-center gap-2">

                  <span
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${getPriorityStyle(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>


                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${getStatusStyle(
                      task.status
                    )}`}
                  >
                    {task.status}
                  </span>

                </div>

              </div>


              {/* Assigned To */}

              <div className="flex min-w-[180px] items-center gap-2">

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100">

                  <User
                    size={15}
                    className="text-violet-600"
                  />

                </div>


                <div>

                  <p className="text-xs text-slate-400">
                    Assigned To
                  </p>

                  <p className="text-sm font-medium text-slate-700">
                    {task.assignedTo}
                  </p>

                </div>

              </div>


              {/* Due Date */}

              <div className="flex min-w-[150px] items-center gap-2">

                <CalendarDays
                  size={17}
                  className="text-slate-400"
                />


                <div>

                  <p className="text-xs text-slate-400">
                    Due Date
                  </p>

                  <p className="text-sm font-medium text-slate-700">
                    {new Date(
                      task.dueDate
                    ).toLocaleDateString()}
                  </p>

                </div>

              </div>


              {/* Progress */}

              <div className="min-w-[150px]">

                <div className="flex items-center justify-between">

                  <span className="text-xs text-slate-400">
                    Progress
                  </span>

                  <span className="text-xs font-semibold text-slate-700">
                    {task.progress}%
                  </span>

                </div>


                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">

                  <div
                    className={`h-full rounded-full ${getProgressColor(
                      task.progress
                    )}`}
                    style={{
                      width: `${task.progress}%`,
                    }}
                  />

                </div>

              </div>


              {/* Status Change */}

              <select
                value={task.status}
                onChange={(event) =>
                  changeTaskStatus(
                    task.id,
                    event.target.value
                  )
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 outline-none transition focus:border-blue-500"
              >

                <option value="Pending">
                  Pending
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Completed">
                  Completed
                </option>

              </select>


              {/* Delete */}

              <button
                onClick={() =>
                  deleteTask(task.id)
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                title="Delete Task"
              >

                <Trash2 size={17} />

              </button>

            </div>

          ))}

        </div>


        {/* Footer */}

        <div className="border-t border-slate-100 px-6 py-4">

          <p className="text-xs text-slate-400">
            Tasks help track the progress and responsibilities
            of your project team.
          </p>

        </div>

      </section>


      {/* Add Task Modal */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">

          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>

                <h2 className="text-lg font-semibold text-slate-900">
                  Add New Task
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Create a task for this project.
                </p>

              </div>


              <button
                onClick={() => setShowModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100"
              >

                <X size={19} />

              </button>

            </div>


            {/* Form */}

            <form
              onSubmit={handleAddTask}
              className="space-y-5 px-6 py-6"
            >

              {/* Task Title */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Task Title
                </label>

                <input
                  type="text"
                  value={newTask.title}
                  onChange={(event) =>
                    setNewTask({
                      ...newTask,
                      title: event.target.value,
                    })
                  }
                  placeholder="Enter task title"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

              </div>


              {/* Assigned To */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Assigned To
                </label>

                <select
                  value={newTask.assignedTo}
                  onChange={(event) =>
                    setNewTask({
                      ...newTask,
                      assignedTo: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                >

                  <option value="">
                    Select Team Member
                  </option>

                  <option value="Pavan Kalyan R">
                    Pavan Kalyan R
                  </option>

                  <option value="Rahul E">
                    Rahul E
                  </option>

                  <option value="Navaneeth S Batni">
                    Navaneeth S Batni
                  </option>

                  <option value="Parmesh S">
                    Parmesh S
                  </option>

                  <option value="Supreeth BK">
                    Supreeth BK
                  </option>

                </select>

              </div>


              {/* Priority + Status */}

              <div className="grid gap-4 sm:grid-cols-2">

                <div>

                  <label className="text-sm font-medium text-slate-700">
                    Priority
                  </label>

                  <select
                    value={newTask.priority}
                    onChange={(event) =>
                      setNewTask({
                        ...newTask,
                        priority: event.target.value,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500"
                  >

                    <option value="Low">
                      Low
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="High">
                      High
                    </option>

                    <option value="Critical">
                      Critical
                    </option>

                  </select>

                </div>


                <div>

                  <label className="text-sm font-medium text-slate-700">
                    Status
                  </label>

                  <select
                    value={newTask.status}
                    onChange={(event) =>
                      setNewTask({
                        ...newTask,
                        status: event.target.value,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500"
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="In Progress">
                      In Progress
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                  </select>

                </div>

              </div>


              {/* Due Date */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Due Date
                </label>

                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(event) =>
                    setNewTask({
                      ...newTask,
                      dueDate: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

              </div>


              {/* Buttons */}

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
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Create Task
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </>
  );
};

export default TaskManagement;