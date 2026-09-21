import {
  createContext,
  useEffect,
  useState,
} from "react";
import { loginUser, logoutUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      try {
        const parsed = JSON.parse(savedUser);
        if (
          parsed.email === "rahul01032005@gmail.com" ||
          parsed.email === "admin@example.com"
        ) {
          parsed.role = "Admin";
        }
        setUser(parsed);
        setToken(savedToken);
      } catch (e) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
  }, []);

  // Login - Authenticate via Backend API
  const login = async (emailOrUserData, passwordOrToken) => {
    // If called with already resolved user object and token (legacy support)
    if (typeof emailOrUserData === "object" && emailOrUserData !== null) {
      const email = emailOrUserData.email || "";
      const isDefaultAdmin =
        email === "rahul01032005@gmail.com" || email === "admin@example.com";
      const userWithRole = {
        ...emailOrUserData,
        role: isDefaultAdmin
          ? "Admin"
          : emailOrUserData.role || "Viewer",
      };
      setUser(userWithRole);
      setToken(passwordOrToken);
      localStorage.setItem("user", JSON.stringify(userWithRole));
      localStorage.setItem("token", passwordOrToken);
      return { success: true, user: userWithRole };
    }

    // Call Backend API
    try {
      const data = await loginUser({
        email: emailOrUserData,
        password: passwordOrToken,
      });

      if (data && data.token && data.user) {
        const email = data.user.email || "";
        const isDefaultAdmin =
          email === "rahul01032005@gmail.com" || email === "admin@example.com";
        const userWithRole = {
          ...data.user,
          role: isDefaultAdmin
            ? "Admin"
            : data.user.role || "Viewer",
        };

        setUser(userWithRole);
        setToken(data.token);

        localStorage.setItem("user", JSON.stringify(userWithRole));
        localStorage.setItem("token", data.token);

        return { success: true, user: userWithRole };
      }

      return {
        success: false,
        message: data?.message || "Invalid email or password.",
      };
    } catch (error) {
      const errorMsg =
        error.response?.data?.detail ||
        error.message ||
        "Invalid email or password.";

      return {
        success: false,
        message: errorMsg,
      };
    }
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
    logoutUser();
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