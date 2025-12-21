import { Navigate, useLocation } from "react-router";
import { use, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }


  if (!user) {
    return (
      <Navigate
        to="/loginRegister"
        state={{ from: location.pathname }}
        replace
      />
    );
  }


  return children;
};
