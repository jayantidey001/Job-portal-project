import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, children, role }) {
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default ProtectedRoute;  