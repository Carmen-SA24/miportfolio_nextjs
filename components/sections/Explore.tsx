import React from 'react';

const Explore: React.FC = () => (
  <section className="explore" id="explore">
    <div className="explore-container">
      <h2 className="explore-title">Explora Mi Portafolio</h2>
      <p className="explore-subtitle">
        Descubre mi trabajo, habilidades y trayectoria como desarrolladora 🚀
      </p>
      <div className="explore-grid">
        <div className="explore-card">
          <div className="icon">💻</div>
          <h3>Proyectos</h3>
          <p>Mira mis últimos proyectos de desarrollo web con interfaz moderna y funcionalidad completa.</p>
          <a href="#" className="explore-btn">Ver Proyectos →</a>
        </div>
        <div className="explore-card">
          <div className="icon">⚡</div>
          <h3>Habilidades</h3>
          <p>Explora mi stack técnico incluyendo HTML, CSS, JavaScript, React y más.</p>
          <a href="#" className="explore-btn">Ver Habilidades →</a>
        </div>
        <div className="explore-card">
          <div className="icon">👨‍💻</div>
          <h3>Sobre Mí</h3>
          <p>Conoce más sobre mi trayectoria, pasión por la programación y mis metas como desarrolladora.</p>
          <a href="#" className="explore-btn">Leer Más →</a>
        </div>
        <div className="explore-card">
          <div className="icon">📩</div>
          <h3>Contacto</h3>
          <p>¿Tienes un proyecto o colaboración en mente? ¡Pongámonos en contacto hoy!</p>
          <a href="#" className="explore-btn">Contáctame →</a>
        </div>
      </div>
    </div>
  </section>
);

export default Explore;
