import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { useAuth } from '../context/AuthContext';

const NotFoundPage = () => {
  const { user } = useAuth();

  return (
    <>
      <SEO title="Página no encontrada" description="La página que buscas no existe en La Mesa Restaurante." />
      <div className="not-found-page">
        <div className="not-found-content">
          <div className="not-found-icon" aria-hidden="true">🍽️</div>
          <h1 className="not-found-code">404</h1>
          <h2 className="not-found-title">Plato no encontrado</h2>
          <p className="not-found-desc">
            Parece que esta página no está en nuestro menú.<br />
            Vuelve al inicio y explora lo que tenemos para ti.
          </p>
          <Link to={user ? '/dashboard' : '/'} className="btn btn-primary not-found-btn">
            Volver al inicio
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
