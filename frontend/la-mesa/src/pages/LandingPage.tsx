import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: '🍝', title: 'Cocina Italiana', desc: 'Pastas artesanales y sabores del mediterráneo en cada plato.' },
  { icon: '🥩', title: 'Parrilla Premium', desc: 'Cortes selectos preparados a la leña con el punto exacto.' },
  { icon: '🍰', title: 'Postres de Chef', desc: 'Una dulce conclusión para cada experiencia gastronómica.' },
  { icon: '🍷', title: 'Carta de Vinos', desc: 'Selección curada de vinos nacionales e importados.' },
];

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <>
      <SEO
        title="Bienvenido"
        description="La Mesa — Restaurante. Descubre nuestra carta y realiza tus pedidos en línea."
        ogTitle="La Mesa — Restaurante"
        ogDescription="Gastronomía de autor. Reserva tu experiencia gastronómica hoy."
      />

      <div className="landing">
        {/* Hero */}
        <section className="hero" aria-label="Portada del restaurante">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="hero-eyebrow">Bienvenido a</p>
            <h1 className="hero-title">La Mesa</h1>
            <p className="hero-subtitle">
              Gastronomía de autor en el corazón de la ciudad.<br />
              Cada plato, una historia que merece contarse.
            </p>
            <div className="hero-actions">
              {user ? (
                <Link to="/menu" className="btn btn-hero-primary">Ver el Menú</Link>
              ) : (
                <>
                  <Link to="/login" className="btn btn-hero-primary">Hacer un Pedido</Link>
                  <a href="#propuesta" className="btn btn-hero-secondary">Descubrir más</a>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Propuesta de valor */}
        <section id="propuesta" className="section section-light">
          <div className="container">
            <header className="section-header">
              <h2 className="section-title">Una experiencia, no solo una comida</h2>
              <p className="section-subtitle">
                Ingredientes frescos, técnicas de temporada y una atención que convierte cada visita en un recuerdo.
              </p>
            </header>
            <div className="features-grid">
              {features.map(f => (
                <article key={f.title} className="feature-card">
                  <div className="feature-icon" aria-hidden="true">{f.icon}</div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section section-cta">
          <div className="container cta-container">
            <h2 className="cta-title">Tu mesa te espera</h2>
            <p className="cta-desc">Inicia sesión y explora nuestra carta completa con precios y disponibilidad en tiempo real.</p>
            {!user && (
              <Link to="/login" className="btn btn-cta">
                Ingresar ahora
              </Link>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default LandingPage;
