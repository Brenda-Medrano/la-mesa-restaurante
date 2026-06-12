import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/ui/SEO';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (!email.trim()) e.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Formato de email inválido';
    if (!password) e.password = 'La contraseña es obligatoria';
    else if (password.length < 6) e.password = 'Mínimo 6 caracteres';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err: unknown) {
      setErrors({ general: err instanceof Error ? err.message : 'Error al iniciar sesión' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Iniciar Sesión" description="Accede a tu cuenta en La Mesa Restaurante." />

      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo" aria-hidden="true">🍽️</div>
            <h1 className="auth-title">La Mesa</h1>
            <p className="auth-subtitle">Inicia sesión para continuar</p>
          </div>

          {errors.general && (
            <div className="alert alert-error" role="alert">
              ❌ {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="form auth-form" aria-label="Formulario de inicio de sesión">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email <span className="required">*</span></label>
              <input
                id="email"
                type="email"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                value={email}
                onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: undefined })); }}
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                required
                aria-describedby={errors.email ? 'email-err' : undefined}
              />
              {errors.email && <span id="email-err" className="error-msg" role="alert">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Contraseña <span className="required">*</span></label>
              <input
                id="password"
                type="password"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                value={password}
                onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: undefined })); }}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                aria-describedby={errors.password ? 'password-err' : undefined}
              />
              {errors.password && <span id="password-err" className="error-msg" role="alert">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>

          <p className="auth-footer">
            ¿No tienes cuenta? <Link to="/" className="auth-link">Volver al inicio</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
