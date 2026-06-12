import { useState, useEffect, useCallback } from 'react';
import type{ Producto } from '../../interfaces';
import { productosService } from '../../services/productosService';
import { pedidosService } from '../../services/pedidosService';
import Layout from '../../components/layout/Layout';
import Toast from '../../components/ui/Toast';
import SEO from '../../components/ui/SEO';

interface CartItem {
  producto: Producto;
  cantidad: number;
}

const MenuPage = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [search, setSearch] = useState('');

  const showToast = (message: string, type: 'success' | 'error') => setToast({ message, type });

  const fetchProductos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await productosService.getAll();
      setProductos(data);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al cargar el menú', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProductos(); }, [fetchProductos]);

  const addToCart = (producto: Producto) => {
    setCart(prev => {
      const existing = prev.find(i => i.producto.id === producto.id);
      if (existing) return prev.map(i => i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i);
      return [...prev, { producto, cantidad: 1 }];
    });
    showToast(`${producto.nombre} agregado al pedido`, 'success');
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(i => i.producto.id !== id));

  const updateQty = (id: number, cantidad: number) => {
    if (cantidad <= 0) return removeFromCart(id);
    setCart(prev => prev.map(i => i.producto.id === id ? { ...i, cantidad } : i));
  };

  const totalPrice = cart.reduce((sum, i) => sum + Number(i.producto.precio) * i.cantidad, 0);
  const totalItems = cart.reduce((sum, i) => sum + i.cantidad, 0);

  const handleOrder = async () => {
    if (cart.length === 0) return;
    setOrdering(true);
    try {
      await pedidosService.create(cart.map(i => ({ producto_id: i.producto.id, cantidad: i.cantidad })));
      setCart([]);
      setCartOpen(false);
      showToast('¡Pedido realizado con éxito! 🎉', 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error al realizar el pedido', 'error');
    } finally {
      setOrdering(false);
    }
  };

  const filtered = productos.filter(p => p.nombre.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <SEO title="Menú" description="Explora nuestros platos y realiza tu pedido en La Mesa." />
      <Layout>
        <div className="page">
          <div className="page-header">
            <div>
              <h1 className="page-title">🍽️ Nuestro Menú</h1>
              <p className="page-subtitle">{productos.length} platos disponibles</p>
            </div>
            <button className="btn btn-primary cart-btn" onClick={() => setCartOpen(true)} aria-label={`Ver pedido con ${totalItems} items`}>
              🛒 Mi Pedido {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>
          </div>

          <div className="page-toolbar">
            <input
              type="search"
              className="form-input search-input"
              placeholder="Buscar plato..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Buscar en el menú"
            />
          </div>

          {loading ? (
            <div className="loading-state"><div className="spinner" /><p>Cargando menú...</p></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">🍽️</p>
              <p>No se encontraron platos.</p>
            </div>
          ) : (
            <div className="menu-grid">
              {filtered.map(p => (
                <article key={p.id} className="menu-card">
                  {p.imagen
                    ? <img src={p.imagen} alt={`Fotografía de ${p.nombre}`} className="menu-card-img" loading="lazy" />
                    : <div className="menu-card-img-placeholder" aria-hidden="true">🍽️</div>
                  }
                  <div className="menu-card-body">
                    <h2 className="menu-card-title">{p.nombre}</h2>
                    <p className="menu-card-desc">{p.descripcion}</p>
                    <div className="menu-card-footer">
                      <span className="menu-card-price">Bs. {Number(p.precio).toFixed(2)}</span>
                      <button className="btn btn-primary btn-sm" onClick={() => addToCart(p)}>
                        + Agregar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Carrito lateral */}
        {cartOpen && (
          <div className="cart-overlay" onClick={() => setCartOpen(false)} role="dialog" aria-modal="true" aria-label="Carrito de pedido">
            <aside className="cart-panel" onClick={e => e.stopPropagation()}>
              <div className="cart-header">
                <h2 className="cart-title">🛒 Mi Pedido</h2>
                <button className="modal-close" onClick={() => setCartOpen(false)} aria-label="Cerrar carrito">×</button>
              </div>

              {cart.length === 0 ? (
                <div className="cart-empty">
                  <p>Tu pedido está vacío.</p>
                  <p className="cart-empty-hint">Agrega platos del menú.</p>
                </div>
              ) : (
                <>
                  <ul className="cart-list">
                    {cart.map(item => (
                      <li key={item.producto.id} className="cart-item">
                        <div className="cart-item-info">
                          <span className="cart-item-name">{item.producto.nombre}</span>
                          <span className="cart-item-price">Bs. {(Number(item.producto.precio) * item.cantidad).toFixed(2)}</span>
                        </div>
                        <div className="cart-item-qty">
                          <button onClick={() => updateQty(item.producto.id, item.cantidad - 1)} aria-label="Reducir cantidad">−</button>
                          <span>{item.cantidad}</span>
                          <button onClick={() => updateQty(item.producto.id, item.cantidad + 1)} aria-label="Aumentar cantidad">+</button>
                          <button className="cart-remove" onClick={() => removeFromCart(item.producto.id)} aria-label={`Eliminar ${item.producto.nombre}`}>🗑️</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-footer">
                    <div className="cart-total">
                      <span>Total</span>
                      <span className="cart-total-price">Bs. {totalPrice.toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary btn-full" onClick={handleOrder} disabled={ordering}>
                      {ordering ? 'Procesando...' : '✅ Confirmar Pedido'}
                    </button>
                  </div>
                </>
              )}
            </aside>
          </div>
        )}
      </Layout>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
};

export default MenuPage;
