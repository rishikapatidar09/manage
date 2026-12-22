import API from "./api";

// Login user
const login = async (email, password) => {
  const response = await API.post("/auth/login", {
    email,
    password,
  });

  const data = response.data;

  // Backend returns flat login response
  const user = {
    _id: data._id,
    name: data.name,
    email: data.email,
    role: data.role,
  };

  const token = data.token;

  if (!token || !user.role) {
    throw new Error("Invalid login response from server");
  }

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return {
    token,
    user,
  };
};

// Register student
const register = async (formData) => {
  const response = await API.post("/auth/register", formData);

  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Get saved login information
const getSavedUser = () => {
  const user = localStorage.getItem("user");
  const token = localStorage.getItem("token");

  if (!user || !token) {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch {
    logout();
    return null;
  }
};

const authService = {
  login,
  register,
  logout,
  getSavedUser,
};

export default authService;