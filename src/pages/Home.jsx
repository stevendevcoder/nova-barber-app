import React from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/Home.css';

const Home = ({ user, isAdmin, onLogout, isAuth }) => {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="logo">
          <h1>NOVA</h1>
          <h2>BARBER CLUB</h2>
        </div>
        
        <nav className="navigation">
          <Link to="/" className="nav-link active">Home</Link>
          <Link to="/services" className="nav-link">Servicios</Link>
          <Link to="/contact" className="nav-link">Contacto</Link>
          <Link to="/location" className="nav-link">Ubícanos</Link>
          
          {isAuth ? (
            <>
              <Link to="/book-appointment" className="nav-link">Agendar Cita</Link>
              {isAdmin && (
                <Link to="/admin" className="nav-link admin-link">Admin</Link>
              )}
              <button onClick={onLogout} className="logout-btn">Cerrar Sesión</button>
            </>
          ) : (
            <Link to="/login" className="nav-link">Iniciar Sesión</Link>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="home-main">
        <div className="hero-section">
          <h1 className="hero-title">BIENVENIDO A NOVA BARBER CLUB</h1>
          <p className="hero-subtitle">
            Tu destino definitivo para todas tus necesidades de cuidado personal
          </p>
          
          <div className="hero-buttons">
            <Link to="/services" className="hero-btn primary">
              VER SERVICIOS
            </Link>
            {isAuth ? (
              <Link to="/book-appointment" className="hero-btn secondary">
                AGENDAR CITA
              </Link>
            ) : (
              <Link to="/login" className="hero-btn secondary">
                INICIAR SESIÓN
              </Link>
            )}
          </div>
        </div>

        {/* Información del Usuario */}
        {isAuth && user && (
          <div className="user-info">
            <div className="user-card">
              <h3>¡Bienvenido, {user.name}!</h3>
              <p>Rol: {user.role === 'admin' ? 'Administrador' : 'Cliente'}</p>
              <div className="user-actions">
                <Link to="/book-appointment" className="action-btn">
                  Agendar Nueva Cita
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="action-btn admin">
                    Panel de Administración
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Características Destacadas */}
        <div className="features-section">
          <h2 className="section-title">¿POR QUÉ ELEGIRNOS?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✂️</div>
              <h3>Experiencia Profesional</h3>
              <p>Barberos certificados con años de experiencia en el arte del cuidado masculino.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Atención Personalizada</h3>
              <p>Cada cliente recibe un servicio adaptado a su estilo y preferencias únicas.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Calidad Premium</h3>
              <p>Utilizamos solo los mejores productos y herramientas para garantizar resultados excepcionales.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🕒</div>
              <h3>Horarios Flexibles</h3>
              <p>Abierto de lunes a sábado con horarios que se adaptan a tu agenda.</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="cta-section">
          <h2>¿LISTO PARA TU TRANSFORMACIÓN?</h2>
          <p>Únete a nuestra comunidad y descubre el verdadero arte de la barbería</p>
          
          <div className="cta-buttons">
            <Link to="/services" className="cta-btn primary">
              EXPLORAR SERVICIOS
            </Link>
            <Link to="/contact" className="cta-btn secondary">
              CONTACTARNOS
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>NOVA BARBER CLUB</h4>
            <p>Transformando la experiencia de la barbería tradicional</p>
          </div>
          
          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <Link to="/services">Servicios</Link>
            <Link to="/contact">Contacto</Link>
            <Link to="/location">Ubicación</Link>
          </div>
          
          <div className="footer-section">
            <h4>Horarios</h4>
            <p>Lunes - Sábado</p>
            <p>9:00 AM - 6:00 PM</p>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>📞 (555) 123-4567</p>
            <p>📧 info@novabarberclub.com</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Nova Barber Club. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;