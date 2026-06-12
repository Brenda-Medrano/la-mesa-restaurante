export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'admin' | 'usuario';
}

export interface AuthUser extends Usuario {
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

export interface ProductoForm {
  nombre: string;
  descripcion: string;
  precio: string;
  imagen: string;
}

export interface Pedido {
  id: number;
  usuario_id: number;
  fecha: string;
  estado: 'Pendiente' | 'Preparando' | 'Entregado';
  usuario_nombre?: string;
}

export interface DetallePedido {
  id: number;
  pedido_id: number;
  producto_id: number;
  cantidad: number;
  producto_nombre?: string;
  producto_precio?: number;
}

export interface PedidoDetallado extends Pedido {
  detalles: DetallePedido[];
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}

export interface RegisterData {
  nombre: string;
  email: string;
  password: string;
  rol: 'admin' | 'usuario';
}
