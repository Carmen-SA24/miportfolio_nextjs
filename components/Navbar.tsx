import React from 'react';

interface NavbarProps {
  isMenuOpen: boolean;
  isDarkTheme: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, isDarkTheme, toggleMenu, closeMenu, toggleTheme }) => (
  <nav className="navbar">
    <div className="nav-container">
      <a href="#" className="nav-logo">
        <div className="logo-icon">
          <i className="fas fa-cube"></i>
        </div>
        <span className="logo-text">ASIR</span>
      </a>
      <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
        <li className="nav-item">
          <a href="#home" className="nav-link">
            <i className="fas fa-home"></i>
            Inicio
          </a>
        </li>
        <li className="nav-item">
          <a href="#explore" className="nav-link">
            <i className="fas fa-compass"></i>
            Explorar
          </a>
        </li>
        <li className="nav-item">
          <a href="#projects" className="nav-link">
            <i className="fas fa-layer-group"></i>
            Proyectos
          </a>
          <div className="dropdown">
            <a href="#" className="dropdown-item">
              <i className="fas fa-palette"></i>
              Herramientas de Diseño
            </a>
            <a href="#" className="dropdown-item">
              <i className="fas fa-code"></i>
              Desarrollo
            </a>
            <a href="#" className="dropdown-item">
              <i className="fas fa-chart-bar"></i>
              Analíticas
            </a>
          </div>
        </li>
        <li className="nav-item">
          <a href="#community" className="nav-link">
            <i className="fas fa-users"></i>
            Comunidad
          </a>
        </li>
        <li className="nav-item">
          <a href="#contact" className="nav-link">
            <i className="fas fa-envelope"></i>
            Contacto
          </a>
        </li>
      </ul>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={toggleTheme}>
          <i className={`fas ${!isDarkTheme ? 'fa-moon' : 'fa-sun'}`}></i>
        </button>
        <button className="btn btn-login">
          <i className="fas fa-sign-in-alt"></i>
          Iniciar Sesión
        </button>
        <button className="btn btn-signup">
          <i className="fas fa-user-plus"></i>
          Registrarse
        </button>
      </div>
      <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span style={isMenuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}}></span>
        <span style={isMenuOpen ? { opacity: 0 } : {}}></span>
        <span style={isMenuOpen ? { transform: 'rotate(-45deg) translate(7px, -6px)' } : {}}></span>
      </div>
    </div>
    <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
      <a href="#home" className="mobile-nav-link" onClick={closeMenu}>
        <i className="fas fa-home"></i>
        Inicio
      </a>
      <a href="#explore" className="mobile-nav-link" onClick={closeMenu}>
        <i className="fas fa-compass"></i>
        Explorar
      </a>
      <a href="#projects" className="mobile-nav-link" onClick={closeMenu}>
        <i className="fas fa-layer-group"></i>
        Proyectos
      </a>
      <a href="#community" className="mobile-nav-link" onClick={closeMenu}>
        <i className="fas fa-users"></i>
        Comunidad
      </a>
      <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
        <i className="fas fa-envelope"></i>
        Contacto
      </a>
      <div className="mobile-actions">
        <button className="btn btn-login">
          <i className="fas fa-sign-in-alt"></i>
          Iniciar Sesión
        </button>
        <button className="btn btn-signup">
          <i className="fas fa-user-plus"></i>
          Registrarse
        </button>
      </div>
    </div>
  </nav>
);

export default Navbar;
