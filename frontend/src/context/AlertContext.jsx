import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useProjects } from "./ProjectContext";

const AlertContext = createContext();

export const AlertProvider = ({ children }) => {
  const { projects } = useProjects();

  // Store IDs of alerts marked as read
  const [readAlertIds, setReadAlertIds] = useState(() => {
    const savedReadAlerts = localStorage.getItem(
      "readAlertIds"
    );

    return savedReadAlerts
      ? JSON.parse(savedReadAlerts)
      : [];
  });

  // Generate alerts dynamically from projects
  const alerts = useMemo(() => {
    const generatedAlerts = [];

    projects.forEach((project) => {
      // Critical Risk
      if (project.riskLevel === "Critical") {
        generatedAlerts.push({
          id: `critical-${project.id}`,
          type: "error",
          title: "Critical Project Risk",
          message: `${project.name} has been marked as a critical risk project.`,
          createdAt: project.startDate,
        });
      }

      // High Risk
      if (project.riskLevel === "High") {
        generatedAlerts.push({
          id: `high-${project.id}`,
          type: "warning",
          title: "High Project Risk",
          message: `${project.name} requires attention due to a high risk level.`,
          createdAt: project.startDate,
        });
      }

      // Delayed Project
      if (project.status === "Delayed") {
        generatedAlerts.push({
          id: `delayed-${project.id}`,
          type: "warning",
          title: "Project Delayed",
          message: `${project.name} is currently delayed and requires review.`,
          createdAt: project.startDate,
        });
      }

      // Completed Project
      if (project.status === "Completed") {
        generatedAlerts.push({
          id: `completed-${project.id}`,
          type: "success",
          title: "Project Completed",
          message: `${project.name} has been successfully completed.`,
          createdAt: project.startDate,
          defaultRead: true,
        });
      }
    });

    return generatedAlerts.map((alert) => ({
      ...alert,

      read:
        alert.defaultRead ||
        readAlertIds.includes(alert.id),
    }));
  }, [projects, readAlertIds]);

  // Save read alerts in localStorage
  useEffect(() => {
    localStorage.setItem(
      "readAlertIds",
      JSON.stringify(readAlertIds)
    );
  }, [readAlertIds]);

  // Mark all alerts as read
  const markAllAsRead = () => {
    setReadAlertIds(
      alerts.map((alert) => alert.id)
    );
  };

  // Number of unread alerts
  const unreadAlerts = alerts.filter(
    (alert) => !alert.read
  ).length;

  return (
    <AlertContext.Provider
      value={{
        alerts,
        unreadAlerts,
        markAllAsRead,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
};

// Custom hook
export const useAlerts = () => {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error(
      "useAlerts must be used inside AlertProvider"
    );
  }

  return context;
};