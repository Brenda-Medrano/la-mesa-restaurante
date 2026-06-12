import type { Request, Response } from "express";
import { pool } from "../config/db.js";

// Obtener todos los productos
export const getProductos = async (
    req: Request,
    res: Response
) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM productos ORDER BY nombre"
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al obtener productos"
        });
    }
};

// Obtener un producto específico
export const getProductoById = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;

        const [rows]: any = await pool.query(
            "SELECT * FROM productos WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al obtener producto"
        });
    }
};

// Crear un nuevo producto
export const createProducto = async (
    req: Request,
    res: Response
) => {
    try {
        const { nombre, descripcion, precio, imagen } = req.body;

        // Validar datos requeridos
        if (!nombre || !precio) {
            return res.status(400).json({
                message: "Nombre y precio son requeridos"
            });
        }

        const [result]: any = await pool.query(
            "INSERT INTO productos(nombre, descripcion, precio, imagen) VALUES(?, ?, ?, ?)",
            [nombre, descripcion || null, precio, imagen || null]
        );

        res.status(201).json({
            message: "Producto creado correctamente",
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al crear producto"
        });
    }
};

// Actualizar un producto
export const updateProducto = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, precio, imagen } = req.body;

        // Verificar que el producto existe
        const [existe]: any = await pool.query(
            "SELECT id FROM productos WHERE id = ?",
            [id]
        );

        if (existe.length === 0) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        await pool.query(
            "UPDATE productos SET nombre=?, descripcion=?, precio=?, imagen=? WHERE id=?",
            [nombre, descripcion, precio, imagen, id]
        );

        res.json({
            message: "Producto actualizado correctamente"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al actualizar producto"
        });
    }
};

// Eliminar un producto
export const deleteProducto = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;

        const result: any = await pool.query(
            "DELETE FROM productos WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.json({
            message: "Producto eliminado correctamente"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al eliminar producto"
        });
    }
};