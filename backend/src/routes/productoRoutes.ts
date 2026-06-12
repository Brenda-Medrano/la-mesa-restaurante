import { Router } from "express";
import {
    getProductos,
    getProductoById,
    createProducto,
    updateProducto,
    deleteProducto
} from "../controllers/productoController.js";

import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = Router();

// Obtener todos los productos (público)
router.get("/", getProductos);

// Obtener un producto específico (público)
router.get("/:id", getProductoById);

// Crear producto (requiere autenticación y ser admin)
router.post(
    "/",
    verifyToken,
    verifyAdmin,
    createProducto
);

// Actualizar producto (requiere autenticación y ser admin)
router.put(
    "/:id",
    verifyToken,
    verifyAdmin,
    updateProducto
);

// Eliminar producto (requiere autenticación y ser admin)
router.delete(
    "/:id",
    verifyToken,
    verifyAdmin,
    deleteProducto
);

export default router;