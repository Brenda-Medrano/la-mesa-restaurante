export interface Pedido {

    id?: number;

    usuario_id: number;

    fecha?: Date;

    estado: string;

}
export interface Producto {

    id?: number;

    nombre: string;

    descripcion: string;

    precio: number;

    imagen: string;

}
export interface User {

    id?: number;

    nombre: string;

    email: string;

    password: string;

    rol: string;

}