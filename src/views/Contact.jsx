import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { validators, validateForm } from '../utils/validation';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const validationRules = {
    name: validators.name,
    email: validators.email,
    message: validators.message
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
      // Simular envío del formulario
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitMessage('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      setSubmitMessage('Error al enviar el mensaje. Por favor, intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-container">
      {/* Header */}
      <header className="contact-header">
        <div className="logo">
          <h1>NOVA</h1>
          <h2>BARBER CLUB</h2>
        </div>
        
        <nav className="navigation">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/book-appointment" className="nav-link">Agendar cita</Link>
          <Link to="/services" className="nav-link">Servicios</Link>
          <Link to="/location" className="nav-link">Ubícanos</Link>
          <Link to="/contact" className="nav-link active">Contáctanos</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="contact-main">
        <h1 className="contact-title">CONTÁCTANOS</h1>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">NOMBRE</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Tu nombre completo"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">CORREO ELECTRÓNICO</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="tu@email.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">MENSAJE</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              className={`form-textarea ${errors.message ? 'error' : ''}`}
              placeholder="Escribe tu mensaje aquí..."
              rows="5"
            />
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'ENVIANDO...' : 'ENVIAR'}
          </button>

          {submitMessage && (
            <div className={`submit-message ${submitMessage.includes('Error') ? 'error' : 'success'}`}>
              {submitMessage}
            </div>
          )}
        </form>

        {/* Información de contacto adicional */}
        <div className="contact-info">
          <div className="info-item">
            <h3>Información de Contacto</h3>
            <p><strong>Teléfono:</strong> (555) 123-4567</p>
            <p><strong>Horarios:</strong> Lunes a Sábado 9:00 AM - 6:00 PM</p>
            <p><strong>Dirección:</strong> Calle Principal #123, Ciudad</p>
          </div>
          
          <div className="info-item">
            <h3>Redes Sociales</h3>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Twitter</a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
