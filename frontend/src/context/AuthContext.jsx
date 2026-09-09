import {
  createContext,
  useEffect,
  useState,
} from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
  }, []);

  // Login
  const login = (userData, authToken) => {
    const userWithRole = {
      ...userData,
      role: userData.role || "Viewer",
    };

    setUser(userWithRole);
    setToken(authToken);

    localStorage.setItem(
      "user",
      JSON.stringify(userWithRole)
    );

    localStorage.setItem("token", authToken);
  };

  // Update Profile
  const updateProfile = (updatedData) => {
    setUser((currentUser) => {
      const updatedUser = {
        ...currentUser,
        ...updatedData,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      return updatedUser;
    });
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // Permission checker
  const hasPermission = (permission) => {
    if (!user) return false;

    const rolePermissions = {

      // ADMIN
      Admin: [
        "view_projects",
        "add_projects",
        "edit_projects",
        "delete_projects",
        "view_dashboard",
        "view_analytics",
        "view_alerts",
      ],

      // PROJECT MANAGER
      "Project Manager": [
        "view_projects",
        "add_projects",
        "edit_projects",
        "view_dashboard",
        "view_analytics",
        "view_alerts",
      ],

      // VIEWER
      Viewer: [
        "view_projects",
        "view_dashboard",
        "view_analytics",
        "view_alerts",
      ],
    };

    return (
      rolePermissions[user.role]?.includes(permission) ||
      false
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        updateProfile,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};