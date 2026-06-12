import { useState, useEffect, useCallback } from 'react';
import type { Usuario, RegisterData } from '../../interfaces';
import { usuariosService } from '../../services/usuariosService';
import Layout from '../../components/layout/Layout';
import Modal from '../../components/ui/Modal';
import Toast from '../../components/ui/Toast';
import UsuarioForm from '../../components/forms/UsuarioForm';
import SEO from '../../components/ui/SEO';
import { useAuth } from '../../context/AuthContext';

const UsuariosPage = () => {
  const { user: currentUser } = useAuth();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState<Usuario | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Usuario | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => setToast({ message, type });

  const fetchUsuarios = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usuariosService.getAll();
      setUsuarios(data);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al cargar usuarios', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsuarios(); }, [fetchUsuarios]);

  const handleSubmit = async (data: RegisterData) => {
    setFormLoading(true);
    try {
      if (selected) {
        await usuariosService.update(selected.id, data);
        showToast('Usuario actualizado', 'success');
      } else {
        await usuariosService.create(data);
        showToast('Usuario creado', 'success');
      }
      setIsModalOpen(false);
      fetchUsuarios();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al guardar', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await usuariosService.delete(deleteTarget.id);
      showToast('Usuario eliminado', 'success');
      setDeleteTarget(null);
      fetchUsuarios();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al eliminar', 'error');
    }
  };

  return (
    <>
      <SEO title="Gestión de Usuarios" description="Administra los usuarios del sistema." />
      <Layout>
        <div className="page">
          <div className="page-header">
            <div>
              <h1 className="page-title">👥 Usuarios</h1>
              <p className="page-subtitle">{usuarios.length} cuentas registradas</p>
            </div>
            <button className="btn btn-primary" onClick={() => { setSelected(null); setIsModalOpen(true); }}>
              + Nuevo Usuario
            </button>
          </div>

          {loading ? (
            <div className="loading-state"><div className="spinner" /><p>Cargando usuarios...</p></div>
          ) : (
            <div className="table-wrapper">
              <table className="table" aria-label="Lista de usuarios">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map(u => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td className="td-bold">{u.nombre}</td>
                      <td className="td-muted">{u.email}</td>
                      <td>
                        <span className={`badge ${u.rol === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                          {u.rol === 'admin' ? '👑 Admin' : '👤 Usuario'}
                        </span>
                      </td>
                      <td>
                        <div className="action-btns">
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => { setSelected(u); setIsModalOpen(true); }}
                            aria-label={`Editar ${u.nombre}`}
                          >
                            ✏️ Editar
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => setDeleteTarget(u)}
                            disabled={u.id === currentUser?.id}
                            title={u.id === currentUser?.id ? 'No puedes eliminarte a ti mismo' : ''}
                            aria-label={`Eliminar ${u.nombre}`}
                          >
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selected ? 'Editar Usuario' : 'Nuevo Usuario'}>
        <UsuarioForm usuario={selected} onSubmit={handleSubmit} onCancel={() => setIsModalOpen(false)} loading={formLoading} />
      </Modal>

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Confirmar eliminación" size="sm">
        <p className="confirm-text">
          ¿Eliminar la cuenta de <strong>{deleteTarget?.nombre}</strong>?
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

export default UsuariosPage;
