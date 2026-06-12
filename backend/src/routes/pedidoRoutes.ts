import { Router } from "express";

import {
    getPedidos,
    getPedidoById,
    getMisPedidos,
    createPedido,
    updatePedido,
    deletePedido
} from "../controllers/pedidoController.js";

import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = Router();

// Obtener pedidos del usuario autenticado
router.get(
    "/mis-pedidos",
    verifyToken,
    getMisPedidos
);

// Obtener todos los pedidos
router.get(
    "/",
    verifyToken,
    getPedidos
);

// Obtener un pedido específico
router.get(
    "/:id",
    verifyToken,
    getPedidoById
);

// Crear pedido
router.post(
    "/",
    verifyToken,
    createPedido
);

// Actualizar estado del pedido
router.put(
    "/:id/estado",
    verifyToken,
    verifyAdmin,
    updatePedido
);

// Eliminar pedido
router.delete(
    "/:id",
    verifyToken,
    verifyAdmin,
    deletePedido
);

export default router;