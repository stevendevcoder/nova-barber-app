import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { validators, validateForm } from '../utils/validation';
import AuthController from '../controllers/AuthController';
import '../styles/Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const history = useHistory();

  const validationRules = {
    name: validators.name,
    email: validators.email,
    password: validators.password,
    confirmPassword: (value) => {
      if (!value) return 'La confirmación de contraseña es requerida';
      if (value !== formData.password) return 'Las contraseñas no coinciden';
      return null;
    }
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
      // Intentar registro
      const result = await AuthController.register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      
      if (result.success) {
        setSubmitMessage('¡Registro exitoso! Redirigiendo al login...');
        
        // Redirigir al login después de un breve delay
        setTimeout(() => {
          history.push('/login');
        }, 2000);
      } else {
        setSubmitMessage(result.error || 'Error en el registro');
      }
    } catch (error) {
      setSubmitMessage('Error al procesar el registro. Por favor, intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-container">
      {/* Logo y Título */}
      <div className="register-header">
        <div className="logo">
          <h1>NOVA</h1>
          <h2>BARBER CLUB</h2>
        </div>
        
        <h1 className="register-title">REGÍSTRATE</h1>
      </div>

      {/* Formulario de Registro */}
      <div className="register-form-container">
        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="NOMBRE"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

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

          <div className="form-group">
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
              placeholder="CONFIRMAR CONTRASEÑA"
            />
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
          </div>

          <button 
            type="submit" 
            className="register-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'CREANDO...' : 'CREAR CUENTA'}
          </button>

          {submitMessage && (
            <div className={`submit-message ${submitMessage.includes('Error') ? 'error' : 'success'}`}>
              {submitMessage}
            </div>
          )}
        </form>

        {/* Enlaces adicionales */}
        <div className="register-links">
          <p className="login-text">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="login-link">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </div>

      {/* Enlaces de navegación */}
      <div className="register-navigation">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/services" className="nav-link">Servicios</Link>
        <Link to="/contact" className="nav-link">Contacto</Link>
      </div>
    </div>
  );
};

export default Register;
