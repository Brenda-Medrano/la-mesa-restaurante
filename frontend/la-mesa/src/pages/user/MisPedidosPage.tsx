import { useState, useEffect, useCallback } from 'react';
import type { Pedido } from '../../interfaces';
import { pedidosService } from '../../services/pedidosService';
import Layout from '../../components/layout/Layout';
import Toast from '../../components/ui/Toast';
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

const MisPedidosPage = () => {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const fetchPedidos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await pedidosService.getMisPedidos();
      setPedidos(data);
    } catch (err: unknown) {
      setToast({ message: err instanceof Error ? err.message : 'Error al cargar pedidos', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPedidos(); }, [fetchPedidos]);

  return (
    <>
      <SEO title="Mis Pedidos" description="Revisa el estado de tus pedidos en La Mesa." />
      <Layout>
        <div className="page">
          <div className="page-header">
            <div>
              <h1 className="page-title">📋 Mis Pedidos</h1>
              <p className="page-subtitle">{pedidos.length} pedidos realizados</p>
            </div>
            <button className="btn btn-secondary" onClick={fetchPedidos} aria-label="Actualizar lista">
              🔄 Actualizar
            </button>
          </div>

          {loading ? (
            <div className="loading-state"><div className="spinner" /><p>Cargando tus pedidos...</p></div>
          ) : pedidos.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">📋</p>
              <p>Aún no tienes pedidos.</p>
              <a href="/menu" className="btn btn-primary" style={{ marginTop: '1rem' }}>Ver el Menú</a>
            </div>
          ) : (
            <div className="orders-list">
              {pedidos.map(p => (
                <article key={p.id} className="order-card">
                  <div className="order-card-header">
                    <div>
                      <h2 className="order-id">Pedido #{p.id}</h2>
                      <time className="order-date" dateTime={p.fecha}>
                        {new Date(p.fecha).toLocaleString('es-BO', { dateStyle: 'medium', timeStyle: 'short' })}
                      </time>
                    </div>
                    <span className={`badge badge-lg ${estadoColors[p.estado]}`}>
                      {estadoIcons[p.estado]} {p.estado}
                    </span>
                  </div>

                  {/* Barra de progreso */}
                  <div className="order-progress" aria-label="Progreso del pedido">
                    {(['Pendiente', 'Preparando', 'Entregado'] as Pedido['estado'][]).map((e, i) => (
                      <div
                        key={e}
                        className={`progress-step ${
                          ['Pendiente', 'Preparando', 'Entregado'].indexOf(p.estado) >= i ? 'step-done' : ''
                        }`}
                      >
                        <div className="progress-dot" aria-hidden="true">{estadoIcons[e]}</div>
                        <span className="progress-label">{e}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </Layout>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
};

export default MisPedidosPage;
