import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ClipboardList,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock3,
  CircleDot,
  AlertTriangle,
  CalendarDays,
  User,
  X,
  MoreHorizontal,
  Check,
  Pencil,
  Trash2,
} from "lucide-react";


const TaskManagement = () => {

  const [tasks, setTasks] = useState([

    {
      id: 1,
      title: "Complete project dashboard design",
      project: "Chennai Infrastructure Project",
      assignedTo: "Pavan Kalyan R",
      initials: "PK",
      priority: "High",
      status: "In Progress",
      dueDate: "Sep 15, 2026",
    },

    {
      id: 2,
      title: "Implement authentication module",
      project: "Bengaluru Metro Expansion",
      assignedTo: "Rahul E",
      initials: "RE",
      priority: "Critical",
      status: "To Do",
      dueDate: "Sep 12, 2026",
    },

    {
      id: 3,
      title: "Create project risk analysis report",
      project: "Delhi Transport Development",
      assignedTo: "Navaneeth S Batni",
      initials: "NS",
      priority: "Medium",
      status: "In Progress",
      dueDate: "Sep 18, 2026",
    },

    {
      id: 4,
      title: "Analyze project budget allocation",
      project: "Hyderabad Metro Phase II",
      assignedTo: "Parmesh S",
      initials: "PS",
      priority: "Medium",
      status: "Completed",
      dueDate: "Sep 08, 2026",
    },

    {
      id: 5,
      title: "Review high risk project alerts",
      project: "Mumbai Smart City Project",
      assignedTo: "Supreeth BK",
      initials: "SB",
      priority: "High",
      status: "Overdue",
      dueDate: "Sep 07, 2026",
    },

    {
      id: 6,
      title: "Update analytics performance metrics",
      project: "Chennai Infrastructure Project",
      assignedTo: "Pavan Kalyan R",
      initials: "PK",
      priority: "Low",
      status: "Completed",
      dueDate: "Sep 06, 2026",
    },

    {
      id: 7,
      title: "Validate backend API responses",
      project: "Bengaluru Metro Expansion",
      assignedTo: "Navaneeth S Batni",
      initials: "NS",
      priority: "High",
      status: "In Progress",
      dueDate: "Sep 16, 2026",
    },

    {
      id: 8,
      title: "Prepare weekly project status report",
      project: "Delhi Transport Development",
      assignedTo: "Rahul E",
      initials: "RE",
      priority: "Low",
      status: "To Do",
      dueDate: "Sep 20, 2026",
    },

  ]);


  const [searchTerm, setSearchTerm] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");


  const [
    showAddTask,
    setShowAddTask,
  ] = useState(false);


  const [
    activeTaskMenu,
    setActiveTaskMenu,
  ] = useState(null);


  const [
    showEditTask,
    setShowEditTask,
  ] = useState(false);


  const [
    editingTask,
    setEditingTask,
  ] = useState(null);


  const taskMenuRef = useRef(null);


  const [newTask, setNewTask] =
    useState({

      title: "",

      project: "",

      assignedTo: "",

      priority: "Medium",

      status: "To Do",

      dueDate: "",

    });


  const [
    editTask,
    setEditTask,
  ] = useState({

    title: "",

    project: "",

    assignedTo: "",

    priority: "Medium",

    status: "To Do",

    dueDate: "",

  });



  // =====================================================
  // CLOSE TASK MENU WHEN CLICKING OUTSIDE
  // =====================================================

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        taskMenuRef.current &&
        !taskMenuRef.current.contains(
          event.target
        )
      ) {

        setActiveTaskMenu(null);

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




  // =====================================================
  // TASK STATISTICS
  // =====================================================

  const statistics = useMemo(() => {

    return {

      total: tasks.length,


      todo: tasks.filter(
        (task) =>
          task.status === "To Do"
      ).length,


      progress: tasks.filter(
        (task) =>
          task.status === "In Progress"
      ).length,


      completed: tasks.filter(
        (task) =>
          task.status === "Completed"
      ).length,


      overdue: tasks.filter(
        (task) =>
          task.status === "Overdue"
      ).length,

    };

  }, [tasks]);




  // =====================================================
  // FILTERED TASKS
  // =====================================================

  const filteredTasks = useMemo(() => {

    return tasks.filter((task) => {

      const matchesSearch =

        task.title
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||

        task.project
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||

        task.assignedTo
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );


      const matchesStatus =

        statusFilter === "All" ||

        task.status === statusFilter;


      return (
        matchesSearch &&
        matchesStatus
      );

    });

  }, [

    tasks,
    searchTerm,
    statusFilter,

  ]);




  // =====================================================
  // GET USER INITIALS
  // =====================================================

  const getInitials = (name) => {

    return name

      .split(" ")

      .filter(
        (word) => word.length > 0
      )

      .map(
        (word) => word[0]
      )

      .join("")

      .slice(0, 2)

      .toUpperCase();

  };




  // =====================================================
  // FORMAT DATE FOR DISPLAY
  // =====================================================

  const formatDate = (date) => {

    if (!date) {

      return "";

    }


    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString(
      "en-US",
      {

        month: "short",

        day: "2-digit",

        year: "numeric",

      }
    );

  };




  // =====================================================
  // CONVERT DISPLAY DATE TO INPUT DATE
  // =====================================================

  const convertToInputDate = (
    dateString
  ) => {

    if (!dateString) {

      return "";

    }


    const date = new Date(dateString);


    if (
      Number.isNaN(
        date.getTime()
      )
    ) {

      return "";

    }


    const year =
      date.getFullYear();


    const month =
      String(
        date.getMonth() + 1
      ).padStart(2, "0");


    const day =
      String(
        date.getDate()
      ).padStart(2, "0");


    return `${year}-${month}-${day}`;

  };




  // =====================================================
  // ADD TASK
  // =====================================================

  const handleAddTask = (event) => {

    event.preventDefault();


    if (

      !newTask.title.trim() ||

      !newTask.project.trim() ||

      !newTask.assignedTo.trim() ||

      !newTask.dueDate

    ) {

      return;

    }


    const task = {

      id: Date.now(),


      title:
        newTask.title,


      project:
        newTask.project,


      assignedTo:
        newTask.assignedTo,


      initials:
        getInitials(
          newTask.assignedTo
        ),


      priority:
        newTask.priority,


      status:
        newTask.status,


      dueDate:
        formatDate(
          newTask.dueDate
        ),

    };


    setTasks((currentTasks) => [

      task,

      ...currentTasks,

    ]);


    setNewTask({

      title: "",

      project: "",

      assignedTo: "",

      priority: "Medium",

      status: "To Do",

      dueDate: "",

    });


    setShowAddTask(false);

  };




  // =====================================================
  // COMPLETE TASK
  // =====================================================

  const handleCompleteTask = (
    taskId
  ) => {

    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === taskId

          ? {

              ...task,

              status: "Completed",

            }

          : task

      )

    );


    setActiveTaskMenu(null);

  };




  // =====================================================
  // DELETE TASK
  // =====================================================

  const handleDeleteTask = (
    taskId
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this task?"
      );


    if (!confirmDelete) {

      return;

    }


    setTasks((currentTasks) =>

      currentTasks.filter(
        (task) =>
          task.id !== taskId
      )

    );


    setActiveTaskMenu(null);

  };




  // =====================================================
  // OPEN EDIT TASK
  // =====================================================

  const handleEditTask = (
    task
  ) => {

    setEditingTask(task);


    setEditTask({

      title:
        task.title,


      project:
        task.project,


      assignedTo:
        task.assignedTo,


      priority:
        task.priority,


      status:
        task.status,


      dueDate:
        convertToInputDate(
          task.dueDate
        ),

    });


    setShowEditTask(true);

    setActiveTaskMenu(null);

  };




  // =====================================================
  // SAVE EDITED TASK
  // =====================================================

  const handleSaveEditTask = (
    event
  ) => {

    event.preventDefault();


    if (

      !editTask.title.trim() ||

      !editTask.project.trim() ||

      !editTask.assignedTo.trim() ||

      !editTask.dueDate

    ) {

      return;

    }


    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === editingTask.id

          ? {

              ...task,


              title:
                editTask.title,


              project:
                editTask.project,


              assignedTo:
                editTask.assignedTo,


              initials:
                getInitials(
                  editTask.assignedTo
                ),


              priority:
                editTask.priority,


              status:
                editTask.status,


              dueDate:
                formatDate(
                  editTask.dueDate
                ),

            }

          : task

      )

    );


    setShowEditTask(false);

    setEditingTask(null);

  };




  // =====================================================
  // TOGGLE TASK ACTION MENU
  // =====================================================

  const handleTaskMenu = (
    taskId
  ) => {

    setActiveTaskMenu(
      (currentTaskId) =>

        currentTaskId === taskId

          ? null

          : taskId

    );

  };




  // =====================================================
  // STATUS STYLES
  // =====================================================

  const getStatusStyles = (
    status
  ) => {

    switch (status) {


      case "Completed":

        return `
          bg-emerald-50
          text-emerald-700
          border-emerald-100
        `;


      case "In Progress":

        return `
          bg-blue-50
          text-blue-700
          border-blue-100
        `;


      case "Overdue":

        return `
          bg-rose-50
          text-rose-700
          border-rose-100
        `;


      default:

        return `
          bg-slate-100
          text-slate-600
          border-slate-200
        `;

    }

  };




  // =====================================================
  // PRIORITY STYLES
  // =====================================================

  const getPriorityStyles = (
    priority
  ) => {

    switch (priority) {


      case "Critical":

        return `
          bg-rose-50
          text-rose-700
          border-rose-100
        `;


      case "High":

        return `
          bg-orange-50
          text-orange-700
          border-orange-100
        `;


      case "Medium":

        return `
          bg-amber-50
          text-amber-700
          border-amber-100
        `;


      default:

        return `
          bg-emerald-50
          text-emerald-700
          border-emerald-100
        `;

    }

  };




  // =====================================================
  // STATUS ICON
  // =====================================================

  const getStatusIcon = (
    status
  ) => {

    switch (status) {


      case "Completed":

        return (

          <CheckCircle2
            size={17}
          />

        );


      case "In Progress":

        return (

          <Clock3
            size={17}
          />

        );


      case "Overdue":

        return (

          <AlertTriangle
            size={17}
          />

        );


      default:

        return (

          <CircleDot
            size={17}
          />

        );

    }

  };




  return (

    <div className="space-y-7">


      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">


        <div>


          <div className="flex items-center gap-3">


            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">

              <ClipboardList
                size={24}
              />

            </div>


            <div>


              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">

                Workspace Management

              </p>


              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-800">

                Task Management

              </h1>


            </div>


          </div>



          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">

            Organize project tasks,
            assign team members,
            monitor progress,
            and track deadlines from
            one centralized workspace.

          </p>


        </div>




        <button

          onClick={() =>
            setShowAddTask(true)
          }

          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"

        >

          <Plus size={19} />

          Add Task

        </button>


      </section>




      {/* =====================================================
          TASK STATISTICS
      ===================================================== */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">


        {/* TOTAL TASKS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


          <div className="flex items-start justify-between">


            <div>


              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">

                Total Tasks

              </p>


              <p className="mt-3 text-3xl font-bold text-slate-800">

                {statistics.total}

              </p>


            </div>


            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">

              <ClipboardList
                size={21}
              />

            </div>


          </div>


          <p className="mt-4 text-xs text-slate-500">

            Tasks across all projects

          </p>


        </div>




        {/* TO DO */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


          <div className="flex items-start justify-between">


            <div>


              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">

                To Do

              </p>


              <p className="mt-3 text-3xl font-bold text-slate-700">

                {statistics.todo}

              </p>


            </div>


            <div className="rounded-xl bg-slate-100 p-3 text-slate-600">

              <CircleDot
                size={21}
              />

            </div>


          </div>


          <p className="mt-4 text-xs text-slate-500">

            Waiting to be started

          </p>


        </div>




        {/* IN PROGRESS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


          <div className="flex items-start justify-between">


            <div>


              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">

                In Progress

              </p>


              <p className="mt-3 text-3xl font-bold text-blue-600">

                {statistics.progress}

              </p>


            </div>


            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">

              <Clock3
                size={21}
              />

            </div>


          </div>


          <p className="mt-4 text-xs text-slate-500">

            Currently being worked on

          </p>


        </div>




        {/* COMPLETED */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


          <div className="flex items-start justify-between">


            <div>


              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">

                Completed

              </p>


              <p className="mt-3 text-3xl font-bold text-emerald-600">

                {statistics.completed}

              </p>


            </div>


            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">

              <CheckCircle2
                size={21}
              />

            </div>


          </div>


          <p className="mt-4 text-xs text-slate-500">

            Successfully completed

          </p>


        </div>




        {/* OVERDUE */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


          <div className="flex items-start justify-between">


            <div>


              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">

                Overdue

              </p>


              <p className="mt-3 text-3xl font-bold text-rose-600">

                {statistics.overdue}

              </p>


            </div>


            <div className="rounded-xl bg-rose-50 p-3 text-rose-600">

              <AlertTriangle
                size={21}
              />

            </div>


          </div>


          <p className="mt-4 text-xs text-slate-500">

            Requires immediate attention

          </p>


        </div>


      </section>




      {/* =====================================================
          TASK LIST
      ===================================================== */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">


        {/* HEADER */}

        <div className="flex flex-col gap-5 border-b border-slate-100 p-6 lg:flex-row lg:items-center lg:justify-between">


          <div>


            <h2 className="text-lg font-semibold text-slate-800">

              All Tasks

            </h2>


            <p className="mt-1 text-sm text-slate-500">

              Monitor and manage tasks across your projects.

            </p>


          </div>




          <div className="flex flex-col gap-3 sm:flex-row">


            {/* SEARCH */}

            <div className="flex h-11 w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 sm:w-72">


              <Search
                size={18}
                className="text-slate-400"
              />


              <input

                type="text"

                placeholder="Search tasks..."

                value={searchTerm}

                onChange={(event) =>
                  setSearchTerm(
                    event.target.value
                  )
                }

                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"

              />


            </div>




            {/* STATUS FILTER */}

            <div className="flex items-center gap-2">


              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3">


                <Filter
                  size={17}
                  className="text-slate-400"
                />


                <select

                  value={statusFilter}

                  onChange={(event) =>
                    setStatusFilter(
                      event.target.value
                    )
                  }

                  className="h-11 bg-transparent text-sm text-slate-600 outline-none"

                >


                  <option value="All">

                    All Status

                  </option>


                  <option value="To Do">

                    To Do

                  </option>


                  <option value="In Progress">

                    In Progress

                  </option>


                  <option value="Completed">

                    Completed

                  </option>


                  <option value="Overdue">

                    Overdue

                  </option>


                </select>


              </div>


            </div>


          </div>


        </div>




        {/* =====================================================
            DESKTOP TABLE
        ===================================================== */}

        <div className="hidden overflow-x-auto lg:block">


          <table className="w-full">


            <thead className="border-b border-slate-100 bg-slate-50">


              <tr>


                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Task

                </th>


                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Project

                </th>


                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Assigned To

                </th>


                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Priority

                </th>


                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Status

                </th>


                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Due Date

                </th>


                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">

                  Action

                </th>


              </tr>


            </thead>




            <tbody>


              {filteredTasks.length > 0 ? (


                filteredTasks.map((task) => (


                  <tr

                    key={task.id}

                    className="border-b border-slate-100 transition last:border-none hover:bg-slate-50"

                  >


                    {/* TASK */}

                    <td className="px-6 py-5">


                      <p className="max-w-[240px] text-sm font-semibold text-slate-800">

                        {task.title}

                      </p>


                    </td>




                    {/* PROJECT */}

                    <td className="px-6 py-5">


                      <p className="max-w-[190px] text-sm text-slate-500">

                        {task.project}

                      </p>


                    </td>




                    {/* ASSIGNED */}

                    <td className="px-6 py-5">


                      <div className="flex items-center gap-3">


                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-xs font-semibold text-white">

                          {task.initials}

                        </div>


                        <span className="whitespace-nowrap text-sm text-slate-600">

                          {task.assignedTo}

                        </span>


                      </div>


                    </td>




                    {/* PRIORITY */}

                    <td className="px-6 py-5">


                      <span

                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityStyles(
                          task.priority
                        )}`}

                      >

                        {task.priority}

                      </span>


                    </td>




                    {/* STATUS */}

                    <td className="px-6 py-5">


                      <span

                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyles(
                          task.status
                        )}`}

                      >

                        {getStatusIcon(
                          task.status
                        )}

                        {task.status}

                      </span>


                    </td>




                    {/* DUE DATE */}

                    <td className="px-6 py-5">


                      <div className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-500">


                        <CalendarDays

                          size={16}

                          className="text-slate-400"

                        />


                        {task.dueDate}


                      </div>


                    </td>




                    {/* =====================================================
                        ACTION
                    ===================================================== */}

                    <td className="px-6 py-5">


                      <div className="flex justify-end gap-2">


                        {/* COMPLETE BUTTON */}

                        {task.status !==
                          "Completed" && (


                          <button

                            onClick={() =>
                              handleCompleteTask(
                                task.id
                              )
                            }

                            title="Mark as completed"

                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 transition hover:bg-emerald-100"

                          >

                            <Check size={17} />

                          </button>


                        )}




                        {/* =====================================================
                            THREE DOT ACTION BUTTON
                        ===================================================== */}

                        <div

                          ref={
                            activeTaskMenu === task.id
                              ? taskMenuRef
                              : null
                          }

                          className="relative"

                        >


                          <button

                            onClick={() =>
                              handleTaskMenu(
                                task.id
                              )
                            }

                            title="Task actions"

                            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"

                          >

                            <MoreHorizontal
                              size={19}
                            />

                          </button>




                          {/* ACTION DROPDOWN */}

                          {activeTaskMenu ===
                            task.id && (


                            <div className="absolute right-0 top-11 z-50 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">


                              {/* EDIT */}

                              <button

                                onClick={() =>
                                  handleEditTask(
                                    task
                                  )
                                }

                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-slate-600 transition hover:bg-slate-50"

                              >

                                <Pencil size={16} />

                                Edit Task

                              </button>




                              {/* MARK COMPLETED */}

                              {task.status !==
                                "Completed" && (


                                <button

                                  onClick={() =>
                                    handleCompleteTask(
                                      task.id
                                    )
                                  }

                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-emerald-600 transition hover:bg-emerald-50"

                                >

                                  <Check size={16} />

                                  Mark Completed

                                </button>


                              )}




                              {/* DIVIDER */}

                              <div className="my-1 border-t border-slate-100" />




                              {/* DELETE */}

                              <button

                                onClick={() =>
                                  handleDeleteTask(
                                    task.id
                                  )
                                }

                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-rose-600 transition hover:bg-rose-50"

                              >

                                <Trash2 size={16} />

                                Delete Task

                              </button>


                            </div>


                          )}


                        </div>


                      </div>


                    </td>


                  </tr>


                ))


              ) : (


                <tr>


                  <td

                    colSpan="7"

                    className="px-6 py-16 text-center"

                  >


                    <ClipboardList

                      size={40}

                      className="mx-auto text-slate-300"

                    />


                    <p className="mt-4 text-sm font-medium text-slate-600">

                      No tasks found

                    </p>


                    <p className="mt-1 text-xs text-slate-400">

                      Try changing your search or filters.

                    </p>


                  </td>


                </tr>


              )}


            </tbody>


          </table>


        </div>




        {/* =====================================================
            MOBILE TASK CARDS
        ===================================================== */}

        <div className="space-y-4 p-4 lg:hidden">


          {filteredTasks.map((task) => (


            <div

              key={task.id}

              className="rounded-xl border border-slate-200 p-4"

            >


              <div className="flex items-start justify-between gap-4">


                <div>


                  <h3 className="text-sm font-semibold text-slate-800">

                    {task.title}

                  </h3>


                  <p className="mt-2 text-xs text-slate-500">

                    {task.project}

                  </p>


                </div>




                <span

                  className={`flex-shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getPriorityStyles(
                    task.priority
                  )}`}

                >

                  {task.priority}

                </span>


              </div>




              <div className="mt-4 flex flex-wrap gap-3">


                <div className="flex items-center gap-2 text-xs text-slate-500">


                  <User size={15} />

                  {task.assignedTo}


                </div>




                <div className="flex items-center gap-2 text-xs text-slate-500">


                  <CalendarDays size={15} />

                  {task.dueDate}


                </div>


              </div>




              <div className="mt-4 flex items-center justify-between">


                <span

                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyles(
                    task.status
                  )}`}

                >


                  {getStatusIcon(
                    task.status
                  )}


                  {task.status}


                </span>




                <div className="flex items-center gap-2">


                  {/* COMPLETE */}

                  {task.status !==
                    "Completed" && (


                    <button

                      onClick={() =>
                        handleCompleteTask(
                          task.id
                        )
                      }

                      className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-100"

                    >

                      Complete

                    </button>


                  )}




                  {/* MOBILE EDIT */}

                  <button

                    onClick={() =>
                      handleEditTask(
                        task
                      )
                    }

                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-slate-200"

                  >

                    <Pencil size={16} />

                  </button>


                </div>


              </div>


            </div>


          ))}


        </div>




        {/* FOOTER */}

        <div className="border-t border-slate-100 px-6 py-4">


          <p className="text-sm text-slate-500">


            Showing{" "}


            <span className="font-semibold text-slate-700">

              {filteredTasks.length}

            </span>


            {" "}of{" "}


            <span className="font-semibold text-slate-700">

              {tasks.length}

            </span>


            {" "}tasks


          </p>


        </div>


      </section>




      {/* =====================================================
          ADD TASK MODAL
      ===================================================== */}

      {showAddTask && (


        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">


          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">


            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">


              <div>


                <h2 className="text-lg font-semibold text-slate-800">

                  Create New Task

                </h2>


                <p className="mt-1 text-sm text-slate-500">

                  Add a task and assign it to a team member.

                </p>


              </div>




              <button

                onClick={() =>
                  setShowAddTask(false)
                }

                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"

              >

                <X size={20} />

              </button>


            </div>




            {/* FORM */}

            <form

              onSubmit={handleAddTask}

              className="space-y-5 p-6"

            >


              {/* TASK TITLE */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Task Title

                </label>


                <input

                  type="text"

                  required

                  placeholder="Enter task title"

                  value={newTask.title}

                  onChange={(event) =>
                    setNewTask({

                      ...newTask,

                      title:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              {/* PROJECT */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Project

                </label>


                <input

                  type="text"

                  required

                  placeholder="Enter project name"

                  value={newTask.project}

                  onChange={(event) =>
                    setNewTask({

                      ...newTask,

                      project:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              {/* ASSIGN TO */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Assign To

                </label>


                <input

                  type="text"

                  required

                  placeholder="Enter team member name"

                  value={newTask.assignedTo}

                  onChange={(event) =>
                    setNewTask({

                      ...newTask,

                      assignedTo:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              <div className="grid gap-5 sm:grid-cols-2">


                {/* PRIORITY */}

                <div>


                  <label className="mb-2 block text-sm font-semibold text-slate-700">

                    Priority

                  </label>


                  <select

                    value={newTask.priority}

                    onChange={(event) =>
                      setNewTask({

                        ...newTask,

                        priority:
                          event.target.value,

                      })
                    }

                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"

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




                {/* STATUS */}

                <div>


                  <label className="mb-2 block text-sm font-semibold text-slate-700">

                    Status

                  </label>


                  <select

                    value={newTask.status}

                    onChange={(event) =>
                      setNewTask({

                        ...newTask,

                        status:
                          event.target.value,

                      })
                    }

                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"

                  >


                    <option value="To Do">

                      To Do

                    </option>


                    <option value="In Progress">

                      In Progress

                    </option>


                    <option value="Completed">

                      Completed

                    </option>


                    <option value="Overdue">

                      Overdue

                    </option>


                  </select>


                </div>


              </div>




              {/* DUE DATE */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Due Date

                </label>


                <input

                  type="date"

                  required

                  value={newTask.dueDate}

                  onChange={(event) =>
                    setNewTask({

                      ...newTask,

                      dueDate:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              {/* BUTTONS */}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">


                <button

                  type="button"

                  onClick={() =>
                    setShowAddTask(false)
                  }

                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"

                >

                  Cancel

                </button>




                <button

                  type="submit"

                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"

                >

                  Create Task

                </button>


              </div>


            </form>


          </div>


        </div>


      )}




      {/* =====================================================
          EDIT TASK MODAL
      ===================================================== */}

      {showEditTask && editingTask && (


        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">


          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">


            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">


              <div>


                <h2 className="text-lg font-semibold text-slate-800">

                  Edit Task

                </h2>


                <p className="mt-1 text-sm text-slate-500">

                  Update task information and save your changes.

                </p>


              </div>




              <button

                onClick={() => {

                  setShowEditTask(false);

                  setEditingTask(null);

                }}

                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"

              >

                <X size={20} />

              </button>


            </div>




            {/* EDIT FORM */}

            <form

              onSubmit={handleSaveEditTask}

              className="space-y-5 p-6"

            >


              {/* TASK TITLE */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Task Title

                </label>


                <input

                  type="text"

                  required

                  value={editTask.title}

                  onChange={(event) =>
                    setEditTask({

                      ...editTask,

                      title:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              {/* PROJECT */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Project

                </label>


                <input

                  type="text"

                  required

                  value={editTask.project}

                  onChange={(event) =>
                    setEditTask({

                      ...editTask,

                      project:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              {/* ASSIGN TO */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Assign To

                </label>


                <input

                  type="text"

                  required

                  value={editTask.assignedTo}

                  onChange={(event) =>
                    setEditTask({

                      ...editTask,

                      assignedTo:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              <div className="grid gap-5 sm:grid-cols-2">


                {/* PRIORITY */}

                <div>


                  <label className="mb-2 block text-sm font-semibold text-slate-700">

                    Priority

                  </label>


                  <select

                    value={editTask.priority}

                    onChange={(event) =>
                      setEditTask({

                        ...editTask,

                        priority:
                          event.target.value,

                      })
                    }

                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"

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




                {/* STATUS */}

                <div>


                  <label className="mb-2 block text-sm font-semibold text-slate-700">

                    Status

                  </label>


                  <select

                    value={editTask.status}

                    onChange={(event) =>
                      setEditTask({

                        ...editTask,

                        status:
                          event.target.value,

                      })
                    }

                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"

                  >


                    <option value="To Do">

                      To Do

                    </option>


                    <option value="In Progress">

                      In Progress

                    </option>


                    <option value="Completed">

                      Completed

                    </option>


                    <option value="Overdue">

                      Overdue

                    </option>


                  </select>


                </div>


              </div>




              {/* DUE DATE */}

              <div>


                <label className="mb-2 block text-sm font-semibold text-slate-700">

                  Due Date

                </label>


                <input

                  type="date"

                  required

                  value={editTask.dueDate}

                  onChange={(event) =>
                    setEditTask({

                      ...editTask,

                      dueDate:
                        event.target.value,

                    })
                  }

                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"

                />


              </div>




              {/* BUTTONS */}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">


                <button

                  type="button"

                  onClick={() => {

                    setShowEditTask(false);

                    setEditingTask(null);

                  }}

                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"

                >

                  Cancel

                </button>




                <button

                  type="submit"

                  className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"

                >

                  <Check size={17} />

                  Save Changes

                </button>


              </div>


            </form>


          </div>


        </div>


      )}


    </div>

  );

};


export default TaskManagement;