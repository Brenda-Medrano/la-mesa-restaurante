import type { Request, Response } from "express";
import { pool } from "../config/db.js";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

// ── Tipos ──────────────────────────────────────────────────────────────────

interface PedidoRow extends RowDataPacket {
    id: number;
    usuario_id: number;
    cliente: string;
    email: string;
    fecha: string;
    estado: string;
    total_items: number;
    cantidad_total: number;
}

interface PedidoDetalleRow extends RowDataPacket {
    id: number;
    usuario_id: number;
    nombre: string;
    email: string;
    fecha: string;
    estado: string;
}

interface DetallePedidoRow extends RowDataPacket {
    id: number;
    pedido_id: number;
    producto_id: number;
    cantidad: number;
    nombre: string;
    precio: number;
}

interface ProductoPrecioRow extends RowDataPacket {
    precio: number;
}

// ── Controllers ────────────────────────────────────────────────────────────

// Obtener todos los pedidos con detalles
export const getPedidos = async (req: Request, res: Response): Promise<void> => {
    try {
        const [rows] = await pool.query<PedidoRow[]>(`
            SELECT 
                p.id,
                p.usuario_id,
                u.nombre AS cliente,
                u.email,
                p.fecha,
                p.estado,
                COUNT(dp.id) AS total_items,
                SUM(dp.cantidad) AS cantidad_total
            FROM pedidos p
            INNER JOIN usuarios u ON p.usuario_id = u.id
            LEFT JOIN detalle_pedido dp ON p.id = dp.pedido_id
            GROUP BY p.id
            ORDER BY p.fecha DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener pedidos" });
    }
};

// Obtener detalles de un pedido específico
export const getPedidoById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        const [pedidos] = await pool.query<PedidoDetalleRow[]>(
            `SELECT p.*, u.nombre, u.email 
             FROM pedidos p 
             INNER JOIN usuarios u ON p.usuario_id = u.id 
             WHERE p.id = ?`,
            [id]
        );

        // ✅ Corrección: renombrado a "pedidos" (array) y chequeamos .length correctamente
        if (pedidos.length === 0) {
            res.status(404).json({ message: "Pedido no encontrado" });
            return;
        }

        const [detalles] = await pool.query<DetallePedidoRow[]>(
            `SELECT dp.*, pr.nombre, pr.precio 
             FROM detalle_pedido dp 
             INNER JOIN productos pr ON dp.producto_id = pr.id 
             WHERE dp.pedido_id = ?`,
            [id]
        );

        // ✅ Corrección: accedemos con pedidos[0] sobre el array bien tipado
        res.json({
            pedido: pedidos[0],
            detalles,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener pedido" });
    }
};

// Crear un nuevo pedido
export const createPedido = async (req: Request & { user?: { id: number } }, res: Response): Promise<void> => {
    try {
        const usuario_id = req.user?.id;
        const { productos } = req.body as { productos: { producto_id: number; cantidad: number }[] };

        if (!productos || productos.length === 0) {
            res.status(400).json({ message: "El pedido debe contener al menos un producto" });
            return;
        }

        // Crear el pedido
        const [result] = await pool.query<ResultSetHeader>(
            "INSERT INTO pedidos(usuario_id, estado) VALUES(?, 'Pendiente')",
            [usuario_id]
        );

        const pedido_id = result.insertId;

        // Agregar detalles del pedido
        for (const item of productos) {
            // ✅ Corrección: tipado correcto, usamos ProductoPrecioRow[]
            const [productoRows] = await pool.query<ProductoPrecioRow[]>(
                "SELECT precio FROM productos WHERE id = ?",
                [item.producto_id]
            );

            if (productoRows.length === 0) {
                res.status(404).json({ message: `Producto ${item.producto_id} no encontrado` });
                return;
            }

            await pool.query<ResultSetHeader>(
                "INSERT INTO detalle_pedido(pedido_id, producto_id, cantidad) VALUES(?, ?, ?)",
                [pedido_id, item.producto_id, item.cantidad]
            );
        }

        res.status(201).json({
            message: "Pedido creado correctamente",
            pedido_id,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear pedido" });
    }
};

// Actualizar estado de un pedido
export const updatePedido = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { estado } = req.body as { estado: string };

        const estadosValidos = ["Pendiente", "Preparando", "Entregado"] as const;
        if (!estadosValidos.includes(estado as typeof estadosValidos[number])) {
            res.status(400).json({
                message: `Estado inválido. Debe ser: ${estadosValidos.join(", ")}`,
            });
            return;
        }

        await pool.query<ResultSetHeader>(
            "UPDATE pedidos SET estado = ? WHERE id = ?",
            [estado, id]
        );

        res.json({ message: "Pedido actualizado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar pedido" });
    }
};

// Eliminar un pedido
export const deletePedido = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        await pool.query<ResultSetHeader>(
            "DELETE FROM detalle_pedido WHERE pedido_id = ?",
            [id]
        );

        // ✅ Corrección: tipado correcto con ResultSetHeader para leer affectedRows
        const [result] = await pool.query<ResultSetHeader>(
            "DELETE FROM pedidos WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            res.status(404).json({ message: "Pedido no encontrado" });
            return;
        }

        res.json({ message: "Pedido eliminado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar pedido" });
    }
};
export const getMisPedidos = async (
    req: Request & { user?: { id: number } },
    res: Response
): Promise<void> => {
    try {

        const usuario_id = req.user?.id;

        const [rows] = await pool.query<PedidoRow[]>(`
            SELECT
                p.id,
                p.usuario_id,
                u.nombre AS cliente,
                u.email,
                p.fecha,
                p.estado,
                COUNT(dp.id) AS total_items,
                SUM(dp.cantidad) AS cantidad_total
            FROM pedidos p
            INNER JOIN usuarios u
                ON p.usuario_id = u.id
            LEFT JOIN detalle_pedido dp
                ON p.id = dp.pedido_id
            WHERE p.usuario_id = ?
            GROUP BY p.id
            ORDER BY p.fecha DESC
        `, [usuario_id]);

        res.json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al obtener tus pedidos"
        });

    }
};