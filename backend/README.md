# Backend - API REST Restaurante

## ✅ Errores Corregidos

1. **Imports con extensión `.js`**: Agregué extensión `.js` a todos los imports relativos (requerido por ES modules)
2. **Type-only imports**: Cambié todos los imports de tipos (Request, Response, NextFunction) a `import type` para cumplir con la configuración `verbatimModuleSyntax`
3. **Carpeta de middleware**: Creé carpeta `src/middleware/` correctamente (estaba mal escrita como `meddleware`)
4. **Rutas relativas**: Actualicé todas las rutas de importación en controllers y routes
5. **Configuración TypeScript**: Mejoré tsconfig.json con opciones correctas para ES modules
6. **Configuración de servidor**: Agregué manejo graceful shutdown y variables de entorno

## 📋 Endpoints Disponibles

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Productos (Requiere token)
- `GET /api/productos` - Listar todos los productos
- `POST /api/productos` - Crear producto (solo admin)
- `PUT /api/productos/:id` - Actualizar producto (solo admin)
- `DELETE /api/productos/:id` - Eliminar producto (solo admin)

### Pedidos (Requiere token)
- `GET /api/pedidos` - Listar pedidos
- `POST /api/pedidos` - Crear pedido
- `PUT /api/pedidos/:id` - Actualizar estado (solo admin)
- `DELETE /api/pedidos/:id` - Eliminar pedido (solo admin)

## 🚀 Setup Inicial

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar base de datos
```bash
# Ejecutar el script SQL en MySQL
mysql -u root -p < database.sql
```

### 3. Configurar variables de entorno
El archivo `.env` ya está configurado:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=restaurante
JWT_SECRET=miclavesecreta
PORT=3000
```

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

### 5. Compilar para producción
```bash
npm run build
npm start
```

## 📁 Estructura de Carpetas

```
src/
├── app.ts              # Configuración de Express
├── server.ts           # Punto de entrada
├── config/
│   └── db.ts           # Conexión a MySQL
├── controllers/
│   ├── authController.ts
│   ├── productoController.ts
│   └── pedidoController.ts
├── routes/
│   ├── authRoutes.ts
│   ├── productoRoutes.ts
│   └── pedidoRoutes.ts
├── middleware/
│   ├── verifyToken.ts  # Validar JWT
│   └── verifyAdmin.ts  # Validar role admin
└── interfaces/
    ├── User.ts
    ├── Producto.ts
    └── Pedido.ts
```

## 🔐 Autenticación

La API usa JWT (JSON Web Tokens) para autenticar. 

1. Registra un usuario en `/api/auth/register`
2. Inicia sesión en `/api/auth/login` (recibirás un token)
3. Envía el token en el header: `Authorization: Bearer <token>`

## ⚙️ Tecnologías

- **TypeScript**: Tipado estático
- **Express**: Framework web
- **MySQL2**: Driver de base de datos
- **JWT**: Autenticación
- **Bcrypt**: Hash de contraseñas
- **CORS**: Control de origen

## ✨ Estado

✅ **Todos los errores corregidos**
✅ **Servidor funcionando correctamente**
✅ **API lista para usar**
