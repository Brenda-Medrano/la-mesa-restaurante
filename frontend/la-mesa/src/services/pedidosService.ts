import type{ Pedido, PedidoDetallado } from '../interfaces';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const getHeaders = () => {
  const stored = localStorage.getItem('auth_user');
  const token = stored ? JSON.parse(stored).token : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const pedidosService = {
  async getAll(): Promise<Pedido[]> {
    const res = await fetch(`${API_URL}/pedidos`, { headers: getHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al obtener pedidos');
    return data;
  },

  async getById(id: number): Promise<PedidoDetallado> {
    const res = await fetch(`${API_URL}/pedidos/${id}`, { headers: getHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al obtener pedido');
    return data;
  },

  async getMisPedidos(): Promise<Pedido[]> {
    const res = await fetch(`${API_URL}/pedidos/mis-pedidos`, { headers: getHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al obtener tus pedidos');
    return data;
  },

  async create(productos: { producto_id: number; cantidad: number }[]): Promise<Pedido> {
  const res = await fetch(`${API_URL}/pedidos`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ productos }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al crear pedido');
  }

  return data;
},

  async updateEstado(id: number, estado: Pedido['estado']): Promise<Pedido> {
    const res = await fetch(`${API_URL}/pedidos/${id}/estado`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ estado }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al actualizar estado');
    return data;
  },

  async delete(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/pedidos/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || 'Error al eliminar pedido');
    }
  },
};
