import app from "./app.js";
import { pool } from "./config/db.js";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});

// Manejo de cierre graceful
process.on("SIGTERM", async () => {
    console.log("SIGTERM recibido, cerrando servidor...");
    server.close(async () => {
        await pool.end();
        console.log("Servidor y conexiones cerrados");
        process.exit(0);
    });
});