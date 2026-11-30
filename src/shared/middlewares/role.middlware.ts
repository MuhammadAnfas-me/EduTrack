import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware.js";
import { AppError } from "../errors/app-error.js";

type UserRole = "ADMIN" | "USER";

export const authorize = (...allowedRoles: UserRole[]) => {
    return (
        req: AuthRequest,
        res: Response,
        next: NextFunction
    ) => {
        if (!req.user) {
            return next(new AppError("Authentication required", 401));
        }

        if (!allowedRoles.includes(req.user.role)) {
            return next(new AppError("Access forbidden", 403));
        }

        next();
    };
};
        