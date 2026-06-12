import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/ui/SEO';
import Layout from '../components/layout/Layout';

const DashboardPage = () => {
  const { user, isAdmin, loading } = useAuth();

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? 'Buenos días'
      : hour < 19
      ? 'Buenas tardes'
      : 'Buenas noches';

  const firstName = user?.nombre?.split(' ')[0] || 'Usuario';

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <>
      <SEO
        title="Dashboard"
        description="Panel principal de La Mesa Restaurante."
      />

      <Layout>
        <div className="dashboard">
          <header className="dashboard-header">
            <div>
              <h1 className="dashboard-greeting">
                {greeting}
              </h1>

              <p className="dashboard-role">
                {isAdmin
                  ? '👑 Administrador — Acceso completo'
                  : '👤 Cliente — Explora y haz tus pedidos'}
              </p>
            </div>
          </header>

          <div className="dashboard-cards">
            <Link to="/menu" className="dash-card dash-card-menu">
              <div className="dash-card-icon">🍽️</div>
              <h2 className="dash-card-title">Menú</h2>
              <p className="dash-card-desc">
                Explora nuestros platos y realiza un pedido
              </p>
            </Link>

            <Link to="/mis-pedidos" className="dash-card dash-card-orders">
              <div className="dash-card-icon">📋</div>
              <h2 className="dash-card-title">Mis Pedidos</h2>
              <p className="dash-card-desc">
                Revisa el estado de tus pedidos
              </p>
            </Link>

            {isAdmin && (
              <>
                <Link
                  to="/admin/productos"
                  className="dash-card dash-card-admin"
                >
                  <div className="dash-card-icon">🧑‍🍳</div>
                  <h2 className="dash-card-title">
                    Gestionar Productos
                  </h2>
                  <p className="dash-card-desc">
                    Crea, edita o elimina platos del menú
                  </p>
                </Link>

                <Link
                  to="/admin/pedidos"
                  className="dash-card dash-card-admin"
                >
                  <div className="dash-card-icon">📦</div>
                  <h2 className="dash-card-title">
                    Todos los Pedidos
                  </h2>
                  <p className="dash-card-desc">
                    Administra y actualiza el estado de pedidos
                  </p>
                </Link>

                <Link
                  to="/admin/usuarios"
                  className="dash-card dash-card-admin"
                >
                  <div className="dash-card-icon">👥</div>
                  <h2 className="dash-card-title">
                    Usuarios
                  </h2>
                  <p className="dash-card-desc">
                    Gestiona las cuentas de usuarios
                  </p>
                </Link>
              </>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default DashboardPage;