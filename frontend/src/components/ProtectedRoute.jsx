import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../context/useAuth";
import Loader from "../components/Loader";

function ProtectedRoute({ allowedRole }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader message="Checking authentication..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (
    allowedRole &&
    user.role?.toLowerCase() !== allowedRole.toLowerCase()
  ) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;