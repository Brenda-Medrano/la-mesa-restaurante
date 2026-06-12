import type { Response, NextFunction } from "express";

export const verifyAdmin = (
    req: any,
    res: Response,
    next: NextFunction
) => {

    if (req.user.rol !== "admin") {

        return res.status(403).json({
            message: "Acceso denegado"
        });

    }

    next();

};
