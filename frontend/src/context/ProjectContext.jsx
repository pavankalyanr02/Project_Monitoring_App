import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { projects as initialProjects } from "../data/projects";

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  // Load projects from LocalStorage when the app starts
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("projects");

    if (savedProjects) {
      return JSON.parse(savedProjects);
    }

    return initialProjects;
  });

  // Save projects to LocalStorage whenever projects change
  useEffect(() => {
    localStorage.setItem(
      "projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  // Add Project
  const addProject = (project) => {
    const newProject = {
      ...project,
      id: Date.now(),
    };

    setProjects((currentProjects) => [
      ...currentProjects,
      newProject,
    ]);
  };

  // Update Project
  const updateProject = (id, updatedProject) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === id
          ? { ...project, ...updatedProject }
          : project
      )
    );
  };

  // Delete Project
  const deleteProject = (id) => {
    setProjects((currentProjects) =>
      currentProjects.filter(
        (project) => project.id !== id
      )
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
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