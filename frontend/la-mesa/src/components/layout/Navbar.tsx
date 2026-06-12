import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar" role="navigation" aria-label="Navegación principal">
      <div className="navbar-brand">
        <Link to={user ? '/dashboard' : '/'} className="navbar-logo">
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">La Mesa</span>
        </Link>
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Abrir menú"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
        {user ? (
          <>
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              Inicio
            </Link>
            <Link to="/menu" className={`nav-link ${isActive('/menu') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              Menú
            </Link>
            <Link to="/mis-pedidos" className={`nav-link ${isActive('/mis-pedidos') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              Mis Pedidos
            </Link>
            {isAdmin && (
              <div className="nav-dropdown">
                <button className="nav-link dropdown-trigger" aria-haspopup="true">
                  Administrar ▾
                </button>
                <div className="dropdown-menu">
                  <Link to="/admin/productos" onClick={() => setMenuOpen(false)}>Productos</Link>
                  <Link to="/admin/pedidos" onClick={() => setMenuOpen(false)}>Pedidos</Link>
                  <Link to="/admin/usuarios" onClick={() => setMenuOpen(false)}>Usuarios</Link>
                </div>
              </div>
            )}
            <div className="nav-user">
              <span className="user-badge" title={`Rol: ${user.rol}`}>
                {user.rol === 'admin' ? '👑' : '👤'} {user.nombre}
              </span>
              <button className="btn-logout" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </div>
          </>
        ) : (
          <Link to="/login" className="btn-login">Iniciar sesión</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
