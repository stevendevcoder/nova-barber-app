import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ServiceController from '../controllers/ServiceController';
import '../styles/Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const result = await ServiceController.getAllServices();
      
      if (result.success) {
        setServices(result.services);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Error al cargar los servicios');
    } finally {
      setLoading(false);
    }
  };

  const handleBookService = (serviceId) => {
    // Redirigir a la página de agendar cita con el servicio seleccionado
    window.location.href = `/book-appointment?service=${serviceId}`;
  };

  if (loading) {
    return (
      <div className="services-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Cargando servicios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="services-container">
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={loadServices} className="retry-btn">
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="services-container">
      {/* Header */}
      <header className="services-header">
        <div className="logo">
          <h1>NOVA</h1>
          <h2>BARBER CLUB</h2>
        </div>
        
        <nav className="navigation">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/book-appointment" className="nav-link">Agendar cita</Link>
          <Link to="/services" className="nav-link active">Servicios</Link>
          <Link to="/location" className="nav-link">Ubícanos</Link>
          <Link to="/contact" className="nav-link">Contáctanos</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="services-main">
        <h1 className="services-title">NUESTROS SERVICIOS</h1>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                {service.image === 'scissors-icon' && (
                  <svg viewBox="0 0 24 24" className="icon">
                    <path d="M7 2h10v2h-10z M7 6h10v2h-10z M7 10h10v2h-10z M7 14h10v2h-10z M7 18h10v2h-10z" 
                          fill="none" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                )}
                {service.image === 'razor-icon' && (
                  <svg viewBox="0 0 24 24" className="icon">
                    <path d="M3 3l18 18 M3 21l18-18 M12 3l-9 9 M12 21l9-9" 
                          fill="none" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                )}
                {service.image === 'beard-icon' && (
                  <svg viewBox="0 0 24 24" className="icon">
                    <path d="M12 2c-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5 4.5-2 4.5-4.5S14.5 2 12 2z M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4" 
                          fill="none" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                )}
                {service.image === 'combo-icon' && (
                  <svg viewBox="0 0 24 24" className="icon">
                    <path d="M3 3l18 18 M9 3l6 6 M15 15l6 6" 
                          fill="none" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                )}
              </div>
              
              <h3 className="service-name">{service.name}</h3>
              
              <p className="service-description">{service.description}</p>
              
              <div className="service-details">
                <span className="service-price">${service.price.toFixed(2)}</span>
                <span className="service-duration">{service.duration} min</span>
              </div>
              
              <button 
                className="book-service-btn"
                onClick={() => handleBookService(service.id)}
              >
                AGENDAR CITA
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Services;
