import React from "react";
import { Redirect } from "react-router-dom";

const ProtectedRoute = ({ isAuth, children }) => {
  // Si no está autenticado, redirigir a login
  if (!isAuth) {
    return <Redirect to="/login" />;
  }
  
  // Si está autenticado, mostrar el contenido
  return children;
};

export default ProtectedRoute;