import { Navigate, useLocation } from "react-router";
import { use, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();

  // ⏳ Wait for Firebase auth to load
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }

  // 🔐 Redirect if not logged in
  if (!user) {
    return (
      <Navigate
        to="/loginRegister"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  // ✅ Authorized
  return children;
};
