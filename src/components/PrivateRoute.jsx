import { Navigate } from "react-router-dom";
import { useStore } from "../store/StoreContext.jsx";
import { isAdmin } from "../models/User.js";

export function PrivateRoute({ children, admin = false }) {
  const { user, authLoading } = useStore();
  if (authLoading) return <div className="loading-page">Проверяем сессию…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && !isAdmin(user)) return <Navigate to="/cabinet" replace />;
  return children;
}
