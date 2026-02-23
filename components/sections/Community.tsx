import React from 'react';

const Community: React.FC = () => (
  <section className="community" id="community">
    <div className="community-container">
      <h2 className="community-title">Únete a Mi Comunidad</h2>
      <p className="community-subtitle">
        Conéctate, colabora y sigue mi trayectoria en diferentes plataformas 🚀
      </p>
      <div className="community-grid">
        <div className="community-card">
          <div className="icon">🐙</div>
          <h3>GitHub</h3>
          <p>Mira mis proyectos de código abierto y contribuciones a la comunidad de desarrolladores.</p>
          <a href="#" className="community-btn">Seguir →</a>
        </div>
        <div className="community-card">
          <div className="icon">💼</div>
          <h3>LinkedIn</h3>
          <p>Conéctate profesionalmente y ve mi experiencia laboral y logros.</p>
          <a href="#" className="community-btn">Conectar →</a>
        </div>
        <div className="community-card">
          <div className="icon">🎥</div>
          <h3>YouTube</h3>
          <p>Mira tutoriales de programación, walkthroughs de proyectos y sesiones de codificación en vivo.</p>
          <a href="#" className="community-btn">Suscribirse →</a>
        </div>
        <div className="community-card">
          <div className="icon">🐦</div>
          <h3>Twitter</h3>
          <p>Sigue para actualizaciones, consejos y debates interesantes para desarrolladores.</p>
          <a href="#" className="community-btn">Seguir →</a>
        </div>
      </div>
    </div>
  </section>
);

export default Community;
