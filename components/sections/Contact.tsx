import React from 'react';

const Contact: React.FC = () => (
  <section className="contact" id="contact">
    <div className="contact-container">
      <h2 className="contact-title">Trabajemos Juntos</h2>
      <p className="contact-subtitle">
        ¿Tienes una idea de proyecto o solo quieres saludar? ¡Contáctame! 🚀
      </p>
      <div className="contact-grid">
        <div className="contact-info-card">
          <h3>Información de Contacto</h3>
          <p>No dudes en comunicarte por correo, teléfono o redes sociales.</p>
          <div className="info-item">
            <span className="icon">📍</span>
            <p>Huércal-Overa, Almería, España</p>
          </div>
          <div className="info-item">
            <span className="icon">✉️</span>
            <p>csalavi871@g.educaand.es</p>
          </div>
          <div className="info-item">
            <span className="icon">📞</span>
            <p>+34 612 345 6784</p>
          </div>
          <div className="social-links">
            <a href="#" className="social-btn">🐙 GitHub</a>
            <a href="#" className="social-btn">💼 LinkedIn</a>
            <a href="#" className="social-btn">🎥 YouTube</a>
            <a href="#" className="social-btn">🐦 Twitter</a>
          </div>
        </div>
        <div className="contact-form-card">
          <h3>Envíame un Mensaje</h3>
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Tu Nombre" required />
              <input type="email" placeholder="Tu Correo" required />
            </div>
            <textarea placeholder="Tu Mensaje" rows={6} required></textarea>
            <button type="submit" className="btn btn-gradient">Enviar Mensaje</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
