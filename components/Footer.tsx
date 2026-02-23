import React from 'react';

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="footer-container">
      <p className="footer-text">
        Realizado por <span>Carmen</span><span className="copyright-symbol">©</span>2025 Todos los derechos reservados.
      </p>
      <div className="footer-social-links">
        <a href="#" className="social-icon" aria-label="GitHub"><i className="fab fa-github"></i></a>
        <a href="#" className="social-icon" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
        <a href="#" className="social-icon" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
      </div>
    </div>
  </footer>
);

export default Footer;
