import React, { useState, useEffect } from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import Login from "./views/Login";
import RegisterForm from "./components/RegisterForm";
import ContactForm from "./components/ContactForm";
import ProtectedRoute from "./routes/ProtectedRoute";
import Home from "./pages/Home";
import Services from "./views/Services";
import Contact from "./views/Contact";
import AuthController from "./controllers/AuthController";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Verificar autenticación al cargar la app (pero no es estricta)
    const checkAuth = () => {
      const isAuthenticated = AuthController.checkAuth();
      setIsAuth(isAuthenticated);
      
      if (isAuthenticated) {
        const user = AuthController.getCurrentUser();
        setCurrentUser(user);
        setIsAdmin(user.role === 'admin');
      }
    };

    checkAuth();
  }, []);

  const handleLogin = (userData) => {
    setIsAuth(true);
    setCurrentUser(userData);
    setIsAdmin(userData.role === 'admin');
  };

  const handleLogout = () => {
    AuthController.logout();
    setIsAuth(false);
    setIsAdmin(false);
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <Switch>
        {/* Rutas públicas - sin autenticación estricta */}
        <Route path="/login" component={() => <Login onLogin={handleLogin} />} />
        <Route path="/register" component={RegisterForm} />
        <Route path="/contact" component={Contact} />
        <Route path="/services" component={Services} />
        <Route path="/location" component={() => <div>Página de Ubicación (en desarrollo)</div>} />
        
        {/* Ruta principal - accesible sin login */}
        <Route
          path="/"
          render={() => (
            <Home 
              user={currentUser}
              isAdmin={isAdmin}
              onLogout={handleLogout}
              isAuth={isAuth}
            />
          )}
        />
        
        {/* Ruta para agendar cita (requiere autenticación) */}
        <Route
          path="/book-appointment"
          render={() => (
            <ProtectedRoute isAuth={isAuth}>
              <div>Página de Agendar Cita (en desarrollo)</div>
            </ProtectedRoute>
          )}
        />
        
        {/* Ruta para administración (solo admin) */}
        <Route
          path="/admin"
          render={() => (
            <ProtectedRoute isAuth={isAuth && isAdmin}>
              <div>Panel de Administración (en desarrollo)</div>
            </ProtectedRoute>
          )}
        />
        
        {/* Ruta 404 */}
        <Route path="*" component={() => <div>Página no encontrada</div>} />
      </Switch>
    </BrowserRouter>
  );
}

export default App;