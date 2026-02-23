import React from 'react';

const Hero: React.FC = () => (
  <section className="hero" id="home">
    <div className="hero-container">
      <div className="hero-content">
        <h1>Hola, soy Carmen</h1>
        <p>
          Me apasiona el Frontend y crear proyectos que marquen la diferencia.
          Trabajo para asegurar que cada sitio sea visualmente atractivo, esté bien optimizado
          y ofrezca una gran experiencia de usuario.
        </p>
        <p>
          Mi stack: <strong>Next.js, React, JavaScript, HTML5 y CSS3</strong>.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Ver Portafolio</button>
          <button className="btn btn-outline">Contáctame</button>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-image-wrapper">
          <img src="/image/fondo1.png" alt="Portafolio Hero" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
