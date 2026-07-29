import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";

const VerifiedStudentRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.accountType === "admin") return <Navigate to="/admin" replace />;
  if (!user.isPlacedVerified) return <Navigate to="/dashboard" replace />;

  return children;
};

export default VerifiedStudentRoute;

