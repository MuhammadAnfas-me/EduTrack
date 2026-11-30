import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { UserRepository } from "../domain/user.repository.js";
import { AppError } from "../../../shared/errors/app-error.js";

export class AuthService {
    constructor(
        private readonly userRepository: UserRepository
    ) {}

    async register(data: {
        name: string;
        email: string;
        password: string;
    }) {
        const existingUser = await this.userRepository.findByEmail(data.email);

        if (existingUser) {
            throw new AppError("Email already registered", 409);
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = await this.userRepository.create({
            ...data,
            password: hashedPassword,
            role: "USER"
        });

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };
    }

    async login(data: {
        email: string;
        password: string;
    }) {
        const user = await this.userRepository.findByEmail(data.email);

        if (!user) {
            throw new AppError("Invalid email or password", 401);
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!isPasswordValid) {
            throw new AppError("Invalid email or password", 401);
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            secret,
            {
                expiresIn: "1d"
            }
        );

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }
}