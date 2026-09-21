import { useEffect, useState } from "react";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  LayoutGrid,
  TableProperties,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Loader2,
} from "lucide-react";

import ProjectCard from "../components/projects/ProjectCard";
import ProjectTable from "../components/projects/ProjectTable";

import { useProjects } from "../context/ProjectContext";
import useAuth from "../hooks/useAuth";

const PROJECTS_PER_PAGE = 6;

const Projects = () => {
  const [view, setView] = useState("grid");
  const [evaluatingAll, setEvaluatingAll] = useState(false);

  const [searchParams] = useSearchParams();

  const navbarSearch =
    searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] =
    useState(navbarSearch);

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [riskFilter, setRiskFilter] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");

  const [currentPage, setCurrentPage] =
    useState(1);

  const { projects, evaluateAllProjectsRisk } = useProjects();

  const { hasPermission } = useAuth();

  const handleEvaluateAllRisks = async () => {
    if (!evaluateAllProjectsRisk) return;
    try {
      setEvaluatingAll(true);
      const res = await evaluateAllProjectsRisk();
      alert(`ML Risk Assessment complete! Evaluated ${res.evaluated} projects.`);
    } catch (err) {
      alert("Failed to evaluate all risks: " + (err.response?.data?.detail || err.message));
    } finally {
      setEvaluatingAll(false);
    }
  };


  // Update search whenever Navbar search changes
  useEffect(() => {

    setSearchTerm(navbarSearch);

    setCurrentPage(1);

  }, [navbarSearch]);


  // Reset pagination when filters change
  useEffect(() => {

    setCurrentPage(1);

  }, [
    searchTerm,
    statusFilter,
    riskFilter,
    sortOption,
  ]);


  // Filter projects
  const filteredProjects = projects.filter(
    (project) => {

      const searchText =
        searchTerm.toLowerCase();

      const matchesSearch =
        project.name
          .toLowerCase()
          .includes(searchText) ||

        project.state
          .toLowerCase()
          .includes(searchText) ||

        project.city
          .toLowerCase()
          .includes(searchText);


      const matchesStatus =
        statusFilter === "All" ||
        project.status === statusFilter;


      const matchesRisk =
        riskFilter === "All" ||
        project.riskLevel === riskFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesRisk
      );

    }
  );


  // Sort projects
  const sortedProjects =
    [...filteredProjects].sort(
      (a, b) => {

        switch (sortOption) {

          case "name-asc":

            return a.name.localeCompare(
              b.name
            );


          case "name-desc":

            return b.name.localeCompare(
              a.name
            );


          case "progress-high":

            return (
              b.progress -
              a.progress
            );


          case "progress-low":

            return (
              a.progress -
              b.progress
            );


          case "risk-high": {

            const riskOrder = {

              Critical: 4,

              High: 3,

              Medium: 2,

              Low: 1,

            };


            return (

              riskOrder[b.riskLevel] -

              riskOrder[a.riskLevel]

            );

          }


          default:

            return 0;

        }

      }
    );


  // Pagination
  const totalPages = Math.ceil(

    sortedProjects.length /

    PROJECTS_PER_PAGE

  );


  const startIndex =

    (currentPage - 1) *

    PROJECTS_PER_PAGE;


  const endIndex =

    startIndex +

    PROJECTS_PER_PAGE;


  const paginatedProjects =

    sortedProjects.slice(

      startIndex,

      endIndex

    );


  // Change page
  const goToPage = (page) => {

    if (

      page >= 1 &&

      page <= totalPages

    ) {

      setCurrentPage(page);

    }

  };


  // Reset all filters
  const clearFilters = () => {

    setSearchTerm("");

    setStatusFilter("All");

    setRiskFilter("All");

    setSortOption("default");

    setCurrentPage(1);

  };


  // Check active filters
  const hasActiveFilters =

    searchTerm ||

    statusFilter !== "All" ||

    riskFilter !== "All" ||

    sortOption !== "default";


  return (

    <div className="mx-auto max-w-[1600px] space-y-7">


      {/* ================= PAGE HEADER ================= */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">


        {/* Heading */}

        <div>

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-100 bg-violet-50">

              <FolderKanban
                size={21}
                className="text-violet-600"
              />

            </div>


            <div>

              <div className="flex flex-wrap items-center gap-3">

                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">

                  Projects

                </h1>


                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">

                  {projects.length} Total

                </span>

              </div>


              <p className="mt-1 text-sm text-slate-500">

                Manage, monitor, and track your project portfolio.

              </p>

            </div>

          </div>

        </div>


        {/* Header Actions */}

        <div className="flex flex-wrap items-center gap-3">


          {/* View Toggle */}

          <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1">


            <button

              onClick={() =>
                setView("grid")
              }

              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                view === "grid"

                  ? "bg-white text-violet-600 shadow-sm"

                  : "text-slate-500 hover:text-slate-700"

              }`}

            >

              <LayoutGrid size={17} />

              <span className="hidden sm:inline">

                Grid

              </span>

            </button>



            <button

              onClick={() =>
                setView("table")
              }

              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                view === "table"

                  ? "bg-white text-violet-600 shadow-sm"

                  : "text-slate-500 hover:text-slate-700"

              }`}

            >

              <TableProperties size={17} />

              <span className="hidden sm:inline">

                Table

              </span>

            </button>


          </div>


          {/* Run ML Risk Assessment on All Projects */}
          <button
            type="button"
            onClick={handleEvaluateAllRisks}
            disabled={evaluatingAll}
            title="Evaluate ML risk for all infrastructure projects"
            className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3.5 py-2.5 text-sm font-semibold text-violet-700 shadow-2xs transition hover:bg-violet-100 hover:text-violet-900 disabled:opacity-50 cursor-pointer"
          >
            {evaluatingAll ? (
              <Loader2 size={17} className="animate-spin text-violet-600" />
            ) : (
              <Sparkles size={17} className="text-violet-600" />
            )}
            <span className="hidden sm:inline">
              {evaluatingAll ? "Evaluating All..." : "Run ML Risk Assessment"}
            </span>
          </button>

          {/* Add Project */}

          {hasPermission("add_projects") && (

            <Link

              to="/projects/add"

              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 hover:shadow-md"

            >

              <Plus size={18} />

              Add Project

            </Link>

          )}


        </div>

      </div>



      {/* ================= FILTER PANEL ================= */}

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">


        {/* Filter Header */}

        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">


          <div className="flex items-center gap-3">


            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50">

              <SlidersHorizontal
                size={18}
                className="text-violet-600"
              />

            </div>


            <div>

              <h2 className="text-sm font-semibold text-slate-800">

                Project Filters

              </h2>


              <p className="text-xs text-slate-500">

                Search and refine your project results.

              </p>

            </div>

          </div>


          {hasActiveFilters && (

            <button

              onClick={clearFilters}

              className="inline-flex items-center gap-2 self-start rounded-lg px-3 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-50 sm:self-auto"

            >

              <RotateCcw size={15} />

              Clear Filters

            </button>

          )}


        </div>



        {/* Filters */}

        <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-4">


          {/* Search */}

          <div>

            <label className="mb-2 block text-xs font-medium text-slate-500">

              Search Projects

            </label>


            <div className="relative">


              <Search

                size={17}

                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"

              />


              <input

                type="text"

                placeholder="Name, city or state..."

                value={searchTerm}

                onChange={(event) =>

                  setSearchTerm(
                    event.target.value
                  )

                }

                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"

              />

            </div>

          </div>



          {/* Status */}

          <div>

            <label className="mb-2 block text-xs font-medium text-slate-500">

              Project Status

            </label>


            <div className="relative">


              <Filter

                size={17}

                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"

              />


              <select

                value={statusFilter}

                onChange={(event) =>

                  setStatusFilter(
                    event.target.value
                  )

                }

                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"

              >

                <option value="All">

                  All Status

                </option>


                <option value="Active">

                  Active

                </option>


                <option value="Completed">

                  Completed

                </option>


                <option value="Delayed">

                  Delayed

                </option>


              </select>

            </div>

          </div>



          {/* Risk */}

          <div>

            <label className="mb-2 block text-xs font-medium text-slate-500">

              Risk Level

            </label>


            <div className="relative">


              <Filter

                size={17}

                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"

              />


              <select

                value={riskFilter}

                onChange={(event) =>

                  setRiskFilter(
                    event.target.value
                  )

                }

                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"

              >

                <option value="All">

                  All Risk Levels

                </option>


                <option value="Low">

                  Low Risk

                </option>


                <option value="Medium">

                  Medium Risk

                </option>


                <option value="High">

                  High Risk

                </option>


                <option value="Critical">

                  Critical Risk

                </option>


              </select>

            </div>

          </div>



          {/* Sorting */}

          <div>

            <label className="mb-2 block text-xs font-medium text-slate-500">

              Sort Projects

            </label>


            <div className="relative">


              <ArrowUpDown

                size={17}

                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"

              />


              <select

                value={sortOption}

                onChange={(event) =>

                  setSortOption(
                    event.target.value
                  )

                }

                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"

              >

                <option value="default">

                  Default Order

                </option>


                <option value="name-asc">

                  Name (A → Z)

                </option>


                <option value="name-desc">

                  Name (Z → A)

                </option>


                <option value="progress-high">

                  Progress (High → Low)

                </option>


                <option value="progress-low">

                  Progress (Low → High)

                </option>


                <option value="risk-high">

                  Risk Level (High → Low)

                </option>


              </select>

            </div>

          </div>


        </div>



        {/* Results Footer */}

        <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">


          <p className="text-sm text-slate-500">


            <span className="font-semibold text-slate-800">

              {sortedProjects.length}

            </span>

            {" "}matching projects


          </p>


          {hasActiveFilters && (

            <div className="flex items-center gap-2 text-xs text-violet-600">

              <Filter size={14} />

              Filters active

            </div>

          )}


        </div>


      </section>



      {/* ================= PROJECT DISPLAY ================= */}

      {view === "grid" ? (


        paginatedProjects.length > 0 ? (


          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">


            {paginatedProjects.map(

              (project) => (

                <ProjectCard

                  key={project.id}

                  project={project}

                />

              )

            )}


          </div>


        ) : (


          /* Empty State */

          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center shadow-sm">


            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">


              <FolderKanban

                size={25}

                className="text-slate-400"

              />


            </div>


            <h3 className="mt-5 text-base font-semibold text-slate-800">

              No projects found

            </h3>


            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">

              We couldn't find any projects matching
              your current search or filters.

            </p>


            {hasActiveFilters && (

              <button

                onClick={clearFilters}

                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"

              >

                <RotateCcw size={16} />

                Clear Filters

              </button>

            )}


          </div>


        )


      ) : (


        <ProjectTable

          projects={paginatedProjects}

        />


      )}



      {/* ================= PAGINATION ================= */}

      {totalPages > 1 && (


        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">


          {/* Page Information */}

          <div>


            <p className="text-sm font-medium text-slate-700">

              Showing{" "}

              <span className="text-violet-600">

                {startIndex + 1}

              </span>

              {" "}–{" "}

              <span className="text-violet-600">

                {Math.min(
                  endIndex,
                  sortedProjects.length
                )}

              </span>

              {" "}of{" "}

              <span className="text-violet-600">

                {sortedProjects.length}

              </span>

              {" "}projects

            </p>


            <p className="mt-1 text-xs text-slate-400">

              Page {currentPage} of {totalPages}

            </p>


          </div>



          {/* Controls */}

          <div className="flex items-center gap-2">


            {/* Previous */}

            <button

              onClick={() =>

                goToPage(
                  currentPage - 1
                )

              }

              disabled={
                currentPage === 1
              }

              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"

            >

              <ChevronLeft size={18} />

            </button>



            {/* Page Numbers */}

            {Array.from(

              { length: totalPages },

              (_, index) => index + 1

            ).map((page) => (


              <button

                key={page}

                onClick={() =>
                  goToPage(page)
                }

                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                  currentPage === page

                    ? "bg-violet-600 text-white shadow-sm"

                    : "border border-slate-200 text-slate-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"

                }`}

              >

                {page}

              </button>


            ))}



            {/* Next */}

            <button

              onClick={() =>

                goToPage(
                  currentPage + 1
                )

              }

              disabled={

                currentPage === totalPages

              }

              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"

            >

              <ChevronRight size={18} />

            </button>


          </div>


        </div>


      )}


    </div>

  );

};

export default Projects;