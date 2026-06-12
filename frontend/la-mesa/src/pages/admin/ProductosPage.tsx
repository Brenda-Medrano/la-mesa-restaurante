import { useState, useEffect, useCallback } from 'react';
import type { Producto, ProductoForm } from '../../interfaces';
import { productosService } from '../../services/productosService';
import Layout from '../../components/layout/Layout';
import Modal from '../../components/ui/Modal';
import Toast from '../../components/ui/Toast';
import ProductoFormComponent from '../../components/forms/ProductoForm';
import SEO from '../../components/ui/SEO';

const ProductosPage = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState<Producto | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Producto | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [search, setSearch] = useState('');

  const showToast = (message: string, type: 'success' | 'error') => setToast({ message, type });

  const fetchProductos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await productosService.getAll();
      setProductos(data);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al cargar productos', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProductos(); }, [fetchProductos]);

  const handleOpenCreate = () => { setSelected(null); setIsModalOpen(true); };
  const handleOpenEdit = (p: Producto) => { setSelected(p); setIsModalOpen(true); };

  const handleSubmit = async (data: ProductoForm) => {
    setFormLoading(true);
    try {
      if (selected) {
        await productosService.update(selected.id, data);
        showToast('Producto actualizado correctamente', 'success');
      } else {
        await productosService.create(data);
        showToast('Producto creado correctamente', 'success');
      }
      setIsModalOpen(false);
      fetchProductos();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al guardar', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await productosService.delete(deleteTarget.id);
      showToast('Producto eliminado', 'success');
      setDeleteTarget(null);
      fetchProductos();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al eliminar', 'error');
    }
  };

  const filtered = productos.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    p.descripcion?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SEO title="Gestión de Productos" description="Administra los productos del menú de La Mesa." />
      <Layout>
        <div className="page">
          <div className="page-header">
            <div>
              <h1 className="page-title">🧑‍🍳 Productos</h1>
              <p className="page-subtitle">{productos.length} platos en el menú</p>
            </div>
            <button className="btn btn-primary" onClick={handleOpenCreate}>+ Nuevo Producto</button>
          </div>

          <div className="page-toolbar">
            <input
              type="search"
              className="form-input search-input"
              placeholder="Buscar producto..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Buscar productos"
            />
          </div>

          {loading ? (
            <div className="loading-state"><div className="spinner" /><p>Cargando productos...</p></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">🍽️</p>
              <p>{search ? 'No se encontraron resultados.' : 'No hay productos aún. ¡Crea el primero!'}</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="table" aria-label="Lista de productos">
                <thead>
                  <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id}>
                      <td>
                        {p.imagen
                          ? <img src={p.imagen} alt={`Imagen de ${p.nombre}`} className="table-img" />
                          : <div className="table-img-placeholder" aria-label="Sin imagen">🍽️</div>
                        }
                      </td>
                      <td className="td-bold">{p.nombre}</td>
                      <td className="td-muted">{p.descripcion?.slice(0, 60)}{p.descripcion?.length > 60 ? '...' : ''}</td>
                      <td className="td-price">Bs. {Number(p.precio).toFixed(2)}</td>
                      <td>
                        <div className="action-btns">
                          <button className="btn btn-sm btn-secondary" onClick={() => handleOpenEdit(p)} aria-label={`Editar ${p.nombre}`}>
                            ✏️ Editar
                          </button>
                          <button className="btn btn-sm btn-danger" onClick={() => setDeleteTarget(p)} aria-label={`Eliminar ${p.nombre}`}>
                            🗑️ Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Layout>

      {/* Modal crear/editar */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selected ? 'Editar Producto' : 'Nuevo Producto'}
      >
        <ProductoFormComponent
          producto={selected}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
          loading={formLoading}
        />
      </Modal>

      {/* Modal confirmar eliminar */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Confirmar eliminación"
        size="sm"
      >
        <p className="confirm-text">
          ¿Seguro que deseas eliminar <strong>{deleteTarget?.nombre}</strong>? Esta acción no se puede deshacer.
        </p>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancelar</button>
          <button className="btn btn-danger" onClick={handleDelete}>Sí, eliminar</button>
        </div>
      </Modal>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
};

export default ProductosPage;
