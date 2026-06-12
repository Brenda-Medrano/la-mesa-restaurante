import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import type { Producto, ProductoForm } from '../../interfaces';

interface ProductoFormProps {
  producto?: Producto | null;
  onSubmit: (data: ProductoForm) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const initialForm: ProductoForm = { nombre: '', descripcion: '', precio: '', imagen: '' };

const ProductoFormComponent = ({ producto, onSubmit, onCancel, loading }: ProductoFormProps) => {
  const [form, setForm] = useState<ProductoForm>(initialForm);
  const [errors, setErrors] = useState<Partial<ProductoForm>>({});

  useEffect(() => {
    if (producto) {
      setForm({
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: String(producto.precio),
        imagen: producto.imagen || '',
      });
    } else {
      setForm(initialForm);
    }
    setErrors({});
  }, [producto]);

  const validate = (): boolean => {
    const e: Partial<ProductoForm> = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio';
    else if (form.nombre.trim().length < 3) e.nombre = 'Mínimo 3 caracteres';
    if (!form.descripcion.trim()) e.descripcion = 'La descripción es obligatoria';
    if (!form.precio) e.precio = 'El precio es obligatorio';
    else if (isNaN(Number(form.precio)) || Number(form.precio) <= 0) e.precio = 'Precio inválido';
    if (form.imagen && !/^https?:\/\/.+/.test(form.imagen)) e.imagen = 'Ingresa una URL válida';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(form);
  };

  const handleChange = (field: keyof ProductoForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="form" aria-label="Formulario de producto">
      <div className="form-group">
        <label htmlFor="p-nombre" className="form-label">Nombre <span className="required">*</span></label>
        <input
          id="p-nombre"
          type="text"
          className={`form-input ${errors.nombre ? 'input-error' : ''}`}
          value={form.nombre}
          onChange={handleChange('nombre')}
          placeholder="Ej: Lomo Saltado"
          minLength={3}
          required
          aria-describedby={errors.nombre ? 'p-nombre-err' : undefined}
        />
        {errors.nombre && <span id="p-nombre-err" className="error-msg" role="alert">{errors.nombre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="p-desc" className="form-label">Descripción <span className="required">*</span></label>
        <textarea
          id="p-desc"
          className={`form-input form-textarea ${errors.descripcion ? 'input-error' : ''}`}
          value={form.descripcion}
          onChange={handleChange('descripcion')}
          placeholder="Describe el plato..."
          rows={3}
          required
          aria-describedby={errors.descripcion ? 'p-desc-err' : undefined}
        />
        {errors.descripcion && <span id="p-desc-err" className="error-msg" role="alert">{errors.descripcion}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="p-precio" className="form-label">Precio (Bs.) <span className="required">*</span></label>
        <input
          id="p-precio"
          type="number"
          className={`form-input ${errors.precio ? 'input-error' : ''}`}
          value={form.precio}
          onChange={handleChange('precio')}
          placeholder="0.00"
          min="0.01"
          step="0.01"
          required
          aria-describedby={errors.precio ? 'p-precio-err' : undefined}
        />
        {errors.precio && <span id="p-precio-err" className="error-msg" role="alert">{errors.precio}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="p-imagen" className="form-label">URL de imagen</label>
        <input
          id="p-imagen"
          type="url"
          className={`form-input ${errors.imagen ? 'input-error' : ''}`}
          value={form.imagen}
          onChange={handleChange('imagen')}
          placeholder="https://..."
          aria-describedby={errors.imagen ? 'p-imagen-err' : undefined}
        />
        {errors.imagen && <span id="p-imagen-err" className="error-msg" role="alert">{errors.imagen}</span>}
        {form.imagen && !errors.imagen && (
          <img src={form.imagen} alt="Vista previa del producto" className="img-preview" onError={e => (e.currentTarget.style.display = 'none')} />
        )}
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Guardando...' : producto ? 'Actualizar' : 'Crear Producto'}
        </button>
      </div>
    </form>
  );
};

export default ProductoFormComponent;
