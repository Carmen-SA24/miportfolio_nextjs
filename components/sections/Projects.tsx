import React from 'react';

const Projects: React.FC = () => (
  <section className="projects">
    <div className="projects-container">
      <h2 className="projects-title">Mis Proyectos</h2>
      <p className="projects-subtitle">Algunos de mis trabajos recientes usando HTML, CSS, JavaScript y React</p>
      <div className="projects-grid">
        <div className="project-card">
          <img src="/image/Portfolio_Website.jpg" alt="Proyecto 1" />
          <div className="project-content">
            <h3>Sitio Web de Portafolio</h3>
            <p>Un sitio web personal responsive con interfaz moderna, animaciones y modo oscuro/claro.</p>
            <a href="#" className="project-btn">Ver Proyecto →</a>
          </div>
        </div>
        <div className="project-card">
          <img src="/image/E-commerce_Store.jpg" alt="Proyecto 2" />
          <div className="project-content">
            <h3>Tienda E-commerce</h3>
            <p>Un sitio de comercio electrónico completo con filtros de productos, diseño responsive y animaciones suaves.</p>
            <a href="#" className="project-btn">Ver Proyecto →</a>
          </div>
        </div>
        <div className="project-card">
          <img src="/image/React_Dashboard.jpg" alt="Proyecto 3" />
          <div className="project-content">
            <h3>Panel en React</h3>
            <p>Un dashboard moderno en React con gráficos, estadísticas e interfaz amigable.</p>
            <a href="#" className="project-btn">Ver Proyecto →</a>
          </div>
        </div>
        <div className="project-card">
          <img src="/image/online-blog.jpg" alt="Proyecto 4" />
          <div className="project-content">
            <h3>Plataforma de Blog</h3>
            <p>Una plataforma de blogs limpia con diseño responsive, tema oscuro/claro y función de comentarios.</p>
            <a href="#" className="project-btn">Ver Proyecto →</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Projects;
