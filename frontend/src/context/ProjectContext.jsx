import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getProjects,
  createProject as apiCreateProject,
  updateProject as apiUpdateProject,
  deleteProject as apiDeleteProject,
  evaluateProjectRisk as apiEvaluateProjectRisk,
  evaluateAllProjectsRisk as apiEvaluateAllProjectsRisk,
} from "../services/projectService";
import { projects as initialProjects } from "../data/projects";

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects from the Backend API (PostgreSQL database)
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      if (Array.isArray(data) && data.length > 0) {
        setProjects(data);
        localStorage.setItem("projects", JSON.stringify(data));
        setError(null);
      } else {
        // Fallback to initial projects if backend returns empty
        const savedProjects = localStorage.getItem("projects");
        setProjects(savedProjects ? JSON.parse(savedProjects) : initialProjects);
      }
    } catch (err) {
      console.warn("Backend API unavailable or error, using cached projects:", err);
      setError(err.message);
      const savedProjects = localStorage.getItem("projects");
      setProjects(savedProjects ? JSON.parse(savedProjects) : initialProjects);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Add Project
  const addProject = async (project) => {
    try {
      const created = await apiCreateProject(project);
      setProjects((currentProjects) => [
        ...currentProjects,
        created,
      ]);
      return created;
    } catch (err) {
      console.error("API create failed, saving locally:", err);
      const fallbackProject = {
        ...project,
        id: Date.now(),
      };
      setProjects((currentProjects) => [
        ...currentProjects,
        fallbackProject,
      ]);
      return fallbackProject;
    }
  };

  // Update Project
  const updateProject = async (id, updatedProject) => {
    try {
      const updated = await apiUpdateProject(id, updatedProject);
      setProjects((currentProjects) =>
        currentProjects.map((project) =>
          project.id === id ? { ...project, ...updated } : project
        )
      );
      return updated;
    } catch (err) {
      console.error("API update failed, updating locally:", err);
      setProjects((currentProjects) =>
        currentProjects.map((project) =>
          project.id === id
            ? { ...project, ...updatedProject }
            : project
        )
      );
    }
  };

  // Delete Project
  const deleteProject = async (id) => {
    try {
      await apiDeleteProject(id);
      setProjects((currentProjects) =>
        currentProjects.filter(
          (project) => project.id !== id
        )
      );
    } catch (err) {
      console.error("API delete failed, removing locally:", err);
      setProjects((currentProjects) =>
        currentProjects.filter(
          (project) => project.id !== id
        )
      );
    }
  };

  // Evaluate Risk with ML for a single project
  const evaluateProjectRisk = async (id) => {
    try {
      const riskData = await apiEvaluateProjectRisk(id);
      const newRisk = riskData.risk_level || riskData.riskLevel || "Low";
      setProjects((currentProjects) =>
        currentProjects.map((project) =>
          project.id === id
            ? { ...project, risk_level: newRisk, riskLevel: newRisk }
            : project
        )
      );
      return riskData;
    } catch (err) {
      console.error("Error evaluating project risk:", err);
      throw err;
    }
  };

  // Evaluate Risk with ML for all projects
  const evaluateAllProjectsRisk = async () => {
    try {
      const result = await apiEvaluateAllProjectsRisk();
      await fetchProjects();
      return result;
    } catch (err) {
      console.error("Error evaluating all risks:", err);
      throw err;
    }
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        loading,
        error,
        fetchProjects,
        addProject,
        updateProject,
        deleteProject,
        evaluateProjectRisk,
        evaluateAllProjectsRisk,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error(
      "useProjects must be used inside ProjectProvider"
    );
  }

  return context;
};