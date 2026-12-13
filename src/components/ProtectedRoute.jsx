import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Shows the page only if the user is logged in, otherwise goes to login
function ProtectedRoute({ children }) {
  const { token } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

export default ProtectedRoute;
