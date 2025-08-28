import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { validators, validateForm } from '../utils/validation';
import AuthController from '../controllers/AuthController';
import '../styles/Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const history = useHistory();

  const validationRules = {
    email: validators.email,
    password: validators.password
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validar formulario
    const validation = validateForm(formData, validationRules);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      // Intentar login
      const result = await AuthController.login(formData.email, formData.password);
      
      if (result.success) {
        setSubmitMessage('¡Login exitoso! Redirigiendo...');
        
        // Redirigir después de un breve delay
        setTimeout(() => {
          history.push('/');
        }, 1500);
      } else {
        setSubmitMessage(result.error || 'Error en el login');
      }
    } catch (error) {
      setSubmitMessage('Error al procesar el login. Por favor, intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-container">
      {/* Logo y Título */}
      <div className="login-header">
        <div className="logo">
          <h1>NOVA</h1>
          <h2>BARBER CLUB</h2>
        </div>
        
        <h1 className="login-title">INICIAR SESIÓN</h1>
      </div>

      {/* Formulario de Login */}
      <div className="login-form-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="CORREO ELECTRÓNICO"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="CONTRASEÑA"
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'INICIANDO...' : 'INICIAR SESIÓN'}
          </button>

          {submitMessage && (
            <div className={`submit-message ${submitMessage.includes('Error') ? 'error' : 'success'}`}>
              {submitMessage}
            </div>
          )}
        </form>

        {/* Enlaces adicionales */}
        <div className="login-links">
          <p className="register-text">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="register-link">
              Regístrate aquí
            </Link>
          </p>
          
          <Link to="/forgot-password" className="forgot-password-link">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </div>

      {/* Enlaces de navegación */}
      <div className="login-navigation">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/services" className="nav-link">Servicios</Link>
        <Link to="/contact" className="nav-link">Contacto</Link>
      </div>
    </div>
  );
};

export default Login;
