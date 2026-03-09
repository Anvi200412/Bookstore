import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/Authcontext";

function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    alert("You must login first");
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;