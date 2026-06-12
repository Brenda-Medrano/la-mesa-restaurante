import { useState, useEffect, useCallback } from 'react';
import type { Pedido } from '../../interfaces';
import { pedidosService } from '../../services/pedidosService';
import Layout from '../../components/layout/Layout';
import Toast from '../../components/ui/Toast';
import Modal from '../../components/ui/Modal';
import SEO from '../../components/ui/SEO';

const estadoColors: Record<Pedido['estado'], string> = {
  Pendiente: 'badge-warning',
  Preparando: 'badge-info',
  Entregado: 'badge-success',
};

const estadoIcons: Record<Pedido['estado'], string> = {
  Pendiente: '⏳',
  Preparando: '👨‍🍳',
  Entregado: '✅',
};

const PedidosPage = () => {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Pedido | null>(null);
  const [filterEstado, setFilterEstado] = useState<string>('todos');

  const showToast = (message: string, type: 'success' | 'error') => setToast({ message, type });

  const fetchPedidos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await pedidosService.getAll();
      setPedidos(data);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al cargar pedidos', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPedidos(); }, [fetchPedidos]);

  const handleEstado = async (id: number, estado: Pedido['estado']) => {
    try {
      await pedidosService.updateEstado(id, estado);
      showToast('Estado actualizado', 'success');
      fetchPedidos();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al actualizar', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await pedidosService.delete(deleteTarget.id);
      showToast('Pedido eliminado', 'success');
      setDeleteTarget(null);
      fetchPedidos();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al eliminar', 'error');
    }
  };

  const filtered = filterEstado === 'todos' ? pedidos : pedidos.filter(p => p.estado === filterEstado);

  return (
    <>
      <SEO title="Gestión de Pedidos" description="Administra todos los pedidos del restaurante." />
      <Layout>
        <div className="page">
          <div className="page-header">
            <div>
              <h1 className="page-title">📦 Pedidos</h1>
              <p className="page-subtitle">{pedidos.length} pedidos en total</p>
            </div>
          </div>

          <div className="page-toolbar">
            <div className="filter-group" role="group" aria-label="Filtrar por estado">
              {['todos', 'Pendiente', 'Preparando', 'Entregado'].map(e => (
                <button
                  key={e}
                  className={`filter-btn ${filterEstado === e ? 'active' : ''}`}
                  onClick={() => setFilterEstado(e)}
                >
                  {e === 'todos' ? '📋 Todos' : `${estadoIcons[e as Pedido['estado']]} ${e}`}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="loading-state"><div className="spinner" /><p>Cargando pedidos...</p></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">📦</p>
              <p>No hay pedidos {filterEstado !== 'todos' ? `con estado "${filterEstado}"` : ''}.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="table" aria-label="Lista de pedidos">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Usuario</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                    <th>Cambiar Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id}>
                      <td>#{p.id}</td>
                      <td className="td-bold">{p.usuario_nombre || `Usuario #${p.usuario_id}`}</td>
                      <td className="td-muted">{new Date(p.fecha).toLocaleString('es-BO')}</td>
                      <td>
                        <span className={`badge ${estadoColors[p.estado]}`}>
                          {estadoIcons[p.estado]} {p.estado}
                        </span>
                      </td>
                      <td>
                        <select
                          className="form-input select-sm"
                          value={p.estado}
                          onChange={e => handleEstado(p.id, e.target.value as Pedido['estado'])}
                          aria-label={`Cambiar estado del pedido #${p.id}`}
                        >
                          <option value="Pendiente">Pendiente</option>
                          <option value="Preparando">Preparando</option>
                          <option value="Entregado">Entregado</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => setDeleteTarget(p)}
                          aria-label={`Eliminar pedido #${p.id}`}
                        >
                          🗑️ Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Layout>

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Confirmar eliminación" size="sm">
        <p className="confirm-text">
          ¿Eliminar el pedido <strong>#{deleteTarget?.id}</strong>? Esta acción es irreversible.
        </p>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancelar</button>
          <button className="btn btn-danger" onClick={handleDelete}>Sí, eliminar</button>
        </div>
      </Modal>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
};

export default PedidosPage;
