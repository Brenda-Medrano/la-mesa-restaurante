import type { Usuario, RegisterData } from '../interfaces';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const getHeaders = () => {
  const stored = localStorage.getItem('auth_user');
  const token = stored ? JSON.parse(stored).token : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const usuariosService = {
  async getAll(): Promise<Usuario[]> {
    const res = await fetch(`${API_URL}/usuarios`, { headers: getHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al obtener usuarios');
    return data;
  },

  async create(userData: RegisterData): Promise<Usuario> {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al crear usuario');
    return data;
  },

  async update(id: number, userData: Partial<RegisterData>): Promise<Usuario> {
    const res = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al actualizar usuario');
    return data;
  },

  async delete(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || 'Error al eliminar usuario');
    }
  },
};
