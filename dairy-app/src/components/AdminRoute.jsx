import { Navigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { ADMIN_EMAIL } from "../config/adminConfig";

const AdminRoute = ({ children }) => {
  const [user, loading] = useAuthState(auth);

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (user.email !== ADMIN_EMAIL) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default AdminRoute;