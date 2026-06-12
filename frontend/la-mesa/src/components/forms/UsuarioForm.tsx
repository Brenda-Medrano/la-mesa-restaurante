import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import type { RegisterData, Usuario } from '../../interfaces';

interface UsuarioFormProps {
  usuario?: Usuario | null;
  onSubmit: (data: RegisterData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

interface FormState {
  nombre: string;
  email: string;
  password: string;
  rol: 'admin' | 'usuario';
}

interface FormErrors {
  nombre?: string;
  email?: string;
  password?: string;
}

const UsuarioForm = ({ usuario, onSubmit, onCancel, loading }: UsuarioFormProps) => {
  const [form, setForm] = useState<FormState>({
    nombre: usuario?.nombre || '',
    email: usuario?.email || '',
    password: '',
    rol: usuario?.rol || 'usuario',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio';
    else if (form.nombre.trim().length < 2) e.nombre = 'Mínimo 2 caracteres';
    if (!form.email.trim()) e.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido';
    if (!usuario && !form.password) e.password = 'La contraseña es obligatoria';
    else if (!usuario && form.password.length < 6) e.password = 'Mínimo 6 caracteres';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="form" aria-label="Formulario de usuario">
      <div className="form-group">
        <label htmlFor="u-nombre" className="form-label">Nombre completo <span className="required">*</span></label>
        <input
          id="u-nombre"
          type="text"
          className={`form-input ${errors.nombre ? 'input-error' : ''}`}
          value={form.nombre}
          onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
          placeholder="Ej: Juan Pérez"
          required
        />
        {errors.nombre && <span className="error-msg" role="alert">{errors.nombre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="u-email" className="form-label">Email <span className="required">*</span></label>
        <input
          id="u-email"
          type="email"
          className={`form-input ${errors.email ? 'input-error' : ''}`}
          value={form.email}
          onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
          placeholder="correo@ejemplo.com"
          required
        />
        {errors.email && <span className="error-msg" role="alert">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="u-password" className="form-label">
          Contraseña {!usuario && <span className="required">*</span>}
          {usuario && <span className="form-hint">(dejar vacío para no cambiar)</span>}
        </label>
        <input
          id="u-password"
          type="password"
          className={`form-input ${errors.password ? 'input-error' : ''}`}
          value={form.password}
          onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
          placeholder="Mínimo 6 caracteres"
          minLength={6}
        />
        {errors.password && <span className="error-msg" role="alert">{errors.password}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="u-rol" className="form-label">Rol <span className="required">*</span></label>
        <select
          id="u-rol"
          className="form-input"
          value={form.rol}
          onChange={e => setForm(p => ({ ...p, rol: e.target.value as 'admin' | 'usuario' }))}
        >
          <option value="usuario">Usuario</option>
          <option value="admin">Administrador</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Guardando...' : usuario ? 'Actualizar' : 'Crear Usuario'}
        </button>
      </div>
    </form>
  );
};

export default UsuarioForm;
