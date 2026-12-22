
import { useState, useEffect } from "react";
import AuthContext from "./AuthContext";
import api from "../services/api";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check logged-in user
  useEffect(() => {
    let ignore = false;

    const checkAuth = async () => {
      try {
        const { data } = await api.get("/auth/me");

        if (!ignore) {
          setUser(data.user || data);
        }
      } catch {
        if (!ignore) {
          setUser(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    checkAuth();

    return () => {
      ignore = true;
    };
  }, []);

  // Login
  const login = async (credentials) => {
    const { data } = await api.post(
      "/auth/login",
      credentials
    );

    const token = data.token || data.accessToken;

    if (token) {
      localStorage.setItem("token", token);
    }

    const loggedInUser = data.user || data;

    setUser(loggedInUser);

    return loggedInUser;
  };

  // Register
  const register = async (studentData) => {
    const { data } = await api.post(
      "/auth/register",
      studentData
    );

    return data;
  };

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  const value = {
    user,
    setUser,
    loading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
