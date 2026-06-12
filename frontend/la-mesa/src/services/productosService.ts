import type{ Producto, ProductoForm } from '../interfaces';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const getHeaders = () => {
  const stored = localStorage.getItem('auth_user');
  const token = stored ? JSON.parse(stored).token : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const productosService = {
  async getAll(): Promise<Producto[]> {
    const res = await fetch(`${API_URL}/productos`, { headers: getHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al obtener productos');
    return data;
  },

  async getById(id: number): Promise<Producto> {
    const res = await fetch(`${API_URL}/productos/${id}`, { headers: getHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al obtener producto');
    return data;
  },

  async create(producto: ProductoForm): Promise<Producto> {
    const res = await fetch(`${API_URL}/productos`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ ...producto, precio: parseFloat(producto.precio) }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al crear producto');
    return data;
  },

  async update(id: number, producto: ProductoForm): Promise<Producto> {
    const res = await fetch(`${API_URL}/productos/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ ...producto, precio: parseFloat(producto.precio) }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al actualizar producto');
    return data;
  },

  async delete(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/productos/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || 'Error al eliminar producto');
    }
  },
};
