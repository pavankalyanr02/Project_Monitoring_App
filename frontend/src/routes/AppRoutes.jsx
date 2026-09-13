import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "../pages/Login";

import Dashboard from "../pages/Dashboard";

import Projects from "../pages/Projects";

import ProjectDetails from "../pages/ProjectDetails";

import AddProject from "../pages/AddProject";

import EditProject from "../pages/EditProject";

import Profile from "../pages/Profile";

import RiskAnalysis from "../pages/RiskAnalysis";

import Alerts from "../pages/Alerts";

import Analytics from "../pages/Analytics";

import TaskManagement from "../pages/TaskManagement";

import Layout from "../components/layout/Layout";

import ProtectedRoute from "../components/common/ProtectedRoute";


const AppRoutes = () => {
  return (

    <BrowserRouter>

      <Routes>


        {/* ================= DEFAULT ROUTE ================= */}

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />


        {/* ================= LOGIN ================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* ================= PROTECTED ROUTES ================= */}

        <Route
          element={<ProtectedRoute />}
        >

          <Route
            element={<Layout />}
          >


            {/* ================= DASHBOARD ================= */}

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />


            {/* ================= PROJECTS ================= */}

            <Route
              path="/projects"
              element={<Projects />}
            />


            {/* ================= ADD PROJECT ================= */}

            <Route
              path="/projects/add"
              element={<AddProject />}
            />


            {/* ================= PROJECT DETAILS ================= */}

            <Route
              path="/projects/:projectId"
              element={<ProjectDetails />}
            />


            {/* ================= EDIT PROJECT ================= */}

            <Route
              path="/projects/:projectId/edit"
              element={<EditProject />}
            />


            {/* ================= TASK MANAGEMENT ================= */}

            <Route
              path="/tasks"
              element={<TaskManagement />}
            />


            {/* ================= RISK ANALYSIS ================= */}

            <Route
              path="/risk-analysis"
              element={<RiskAnalysis />}
            />


            {/* ================= ALERTS ================= */}

            <Route
              path="/alerts"
              element={<Alerts />}
            />


            {/* ================= ANALYTICS ================= */}

            <Route
              path="/analytics"
              element={<Analytics />}
            />


            {/* ================= PROFILE ================= */}

            <Route
              path="/profile"
              element={<Profile />}
            />


          </Route>

        </Route>


        {/* ================= UNKNOWN ROUTE ================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />


      </Routes>

    </BrowserRouter>

  );
};


export default AppRoutes;