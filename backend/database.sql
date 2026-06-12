-- Crear base de datos
CREATE DATABASE IF NOT EXISTS restaurante;
USE restaurante;

-- Tabla de usuarios
CREATE TABLE usuarios(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin','usuario') NOT NULL
);

-- Tabla de productos
CREATE TABLE productos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    imagen VARCHAR(255)
);

-- Tabla de pedidos
CREATE TABLE pedidos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('Pendiente','Preparando','Entregado') DEFAULT 'Pendiente',
    FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
);

-- Tabla de detalles de pedidos
CREATE TABLE detalle_pedido(
    id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    FOREIGN KEY(pedido_id) REFERENCES pedidos(id),
    FOREIGN KEY(producto_id) REFERENCES productos(id)
);

-- Crear índices para mejorar rendimiento
CREATE INDEX idx_usuario_email ON usuarios(email);
CREATE INDEX idx_pedido_usuario ON pedidos(usuario_id);
CREATE INDEX idx_pedido_estado ON pedidos(estado);
CREATE INDEX idx_detalle_pedido ON detalle_pedido(pedido_id);
CREATE INDEX idx_detalle_producto ON detalle_pedido(producto_id);

-- Insertar datos de prueba (opcional)
INSERT INTO usuarios (nombre, email, password, rol) VALUES
('Admin', 'admin@restaurante.com', '$2b$10$YourHashedPasswordHere', 'admin'),
('Usuario Prueba', 'usuario@test.com', '$2b$10$YourHashedPasswordHere', 'usuario');

INSERT INTO productos (nombre, descripcion, precio, imagen) VALUES
('Pizza Margherita', 'Pizza clásica con tomate, mozzarella y albahaca', 12.99, 'pizza-margherita.jpg'),
('Hamburguesa Premium', 'Hamburguesa con carne de res, queso y vegetales', 9.99, 'hamburguesa.jpg'),
('Ensalada César', 'Ensalada fresca con pollo y aderezo César', 7.99, 'ensalada.jpg'),
('Pasta Carbonara', 'Pasta con salsa de huevo, queso y tocino', 10.99, 'pasta.jpg'),
('Postre Chocolate', 'Mousse de chocolate casero', 5.99, 'postre.jpg');
