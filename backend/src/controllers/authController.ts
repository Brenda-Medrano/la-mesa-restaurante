import type { Request, Response } from "express";
import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req: Request, res: Response) => {
    try {
        const { nombre, email, password, rol } = req.body;

        const hashPassword = await bcrypt.hash(password, 10);

        await pool.query(
            "INSERT INTO usuarios(nombre,email,password,rol) VALUES(?,?,?,?)",
            [nombre, email, hashPassword, rol]
        );

        res.status(201).json({
            message: "Usuario registrado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error al registrar usuario"
        });
    }
};

export const login = async (req: Request, res: Response) => {

    try {

        const { email, password } = req.body;

        const [rows]: any = await pool.query(
            "SELECT * FROM usuarios WHERE email=?",
            [email]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            });
        }

        const user = rows[0];

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Contraseña incorrecta"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                rol: user.rol
            },
            process.env.JWT_SECRET!,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            token,
            rol: user.rol
        });

    } catch (error) {

        res.status(500).json({
            message: "Error en login"
        });

    }

};