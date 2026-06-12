import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const verifyToken = (
    req: any,
    res: Response,
    next: NextFunction
) => {

    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({
            message: "No autorizado"
        });
    }

    const token = header.split(" ")[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Token inválido"
        });

    }

};
