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
import RiskAnalysis from "../pages/RiskAnalysis";
import Alerts from "../pages/Alerts";
import Analytics from "../pages/Analytics";
import Profile from "../pages/Profile";

import Layout from "../components/layout/Layout";
import ProtectedRoute from "../components/common/ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Login Route */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>

            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            {/* Projects */}
            <Route
              path="/projects"
              element={<Projects />}
            />

            {/* Add Project */}
            <Route
              path="/projects/add"
              element={<AddProject />}
            />

            {/* Edit Project */}
            <Route
              path="/projects/:projectId/edit"
              element={<EditProject />}
            />

            {/* Project Details */}
            <Route
              path="/projects/:projectId"
              element={<ProjectDetails />}
            />

            {/* Risk Analysis */}
            <Route
              path="/risk-analysis"
              element={<RiskAnalysis />}
            />

            {/* Alerts */}
            <Route
              path="/alerts"
              element={<Alerts />}
            />

            {/* Analytics */}
            <Route
              path="/analytics"
              element={<Analytics />}
            />

            {/* Profile */}
            <Route
              path="/profile"
              element={<Profile />}
            />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;