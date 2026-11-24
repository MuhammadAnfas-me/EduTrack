import { Prisma } from "../../generated/prisma/client.js";
import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app-error.js";

export const errorHandler: ErrorRequestHandler = (
    err,
    req,
    res,
    next
) => {

    if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
    ) {
        res.status(409).json({
            success: false,
            message: "A record with this value already exists",
        });
        return;
    }
    // Handle Zod validation errors
    if (err instanceof ZodError) {
        res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
        return;
    }

    // Handle our custom application errors
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
        return;
    }

    // Handle MongoDB duplicate key errors
    if (err.code === 11000) {
        res.status(409).json({
            success: false,
            message: "A duplicate record already exists",
        });
        return;
    }

    // Handle invalid MongoDB ObjectIds
    if (err.name === "CastError") {
        res.status(400).json({
            success: false,
            message: "Invalid ID format",
        });
        return;
    }

    // Handle Mongoose schema validation errors
    if (err.name === "ValidationError") {
        res.status(400).json({
            success: false,
            message: err.message,
        });
        return;
    }

    if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2003"
    ) {
        res.status(409).json({
            success: false,
            message: "Cannot delete this record because it is referenced by another record",
        });
        return;
    }

    // Unexpected errors
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};
